import Company from '../models/Company.js';
import Event from '../models/Event.js';
import Registration from '../models/Registration.js';

export default async function eventRoutes(fastify) {

  // GET /api/events
  fastify.get('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { events: [] };

    const events = await Event.find({ companyId: company._id }).sort({ date: -1 });

    const eventsWithCounts = await Promise.all(
      events.map(async (event) => {
        const registrationCount = await Registration.countDocuments({ eventId: event._id });
        return {
          ...event.toObject(),
          registrationCount,
          attendeesCount: event.attendees?.length || 0,
        };
      })
    );

    return { events: eventsWithCounts };
  });

  // POST /api/events
  fastify.post('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { error: 'Company profile not found' };

    const { title, description, date, image, maxAttendees, constraints, status } = request.body || {};
    if (!title || !date) return { error: 'Title and date are required' };

    const event = await Event.create({
      companyId: company._id,
      organizer: company.name,
      title,
      description: description || '',
      date: new Date(date),
      image: image || null,
      maxAttendees: maxAttendees || 100,
      constraints: constraints || '',
      status: status || 'upcoming',
      attendees: [],
    });

    return { event };
  });

  // PUT /api/events/:id
  fastify.put('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    const event = await Event.findOne({ _id: request.params.id, companyId: company._id });
    if (!event) return { error: 'Event not found' };
    Object.assign(event, request.body || {});
    await event.save();
    return { event };
  });

  // DELETE /api/events/:id
  fastify.delete('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    await Event.deleteOne({ _id: request.params.id, companyId: company._id });
    return { success: true };
  });

  // POST /api/events/:id/register
  fastify.post('/:id/register', {
    preHandler: async (req, rep) => fastify.authenticate(req, rep),
  }, async (request) => {
    const event = await Event.findById(request.params.id);
    if (!event) return { error: 'Event not found' };
    if (event.attendees.length >= event.maxAttendees) return { error: 'Event is full' };

    const alreadyRegistered = await Registration.findOne({ eventId: event._id, userId: request.user.id });
    if (alreadyRegistered) return { error: 'Already registered' };

    await Registration.create({ eventId: event._id, userId: request.user.id });
    event.attendees.push(request.user.id);
    await event.save();

    return { success: true, message: 'Registered successfully' };
  });
}
