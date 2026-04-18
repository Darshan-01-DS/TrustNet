import Company from '../models/Company.js';
import Job from '../models/Job.js';
import Applicant from '../models/Applicant.js';

export default async function jobRoutes(fastify) {

  // GET /api/jobs
  fastify.get('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { jobs: [] };

    const jobs = await Job.find({ companyId: company._id }).sort({ createdAt: -1 });

    const jobsWithCounts = await Promise.all(
      jobs.map(async (job) => {
        const applicantCount = await Applicant.countDocuments({ jobId: job._id });
        return { ...job.toObject(), applicantCount };
      })
    );

    return { jobs: jobsWithCounts };
  });

  // POST /api/jobs
  fastify.post('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { error: 'Company profile not found' };

    const { title, description, requirements, salary, location, minExperience } = request.body || {};
    if (!title) return { error: 'Job title is required' };

    const job = await Job.create({
      companyId: company._id,
      title,
      description: description || '',
      requirements: requirements || '',
      salary: salary || '',
      location: location || '',
      minExperience: minExperience || 0,
    });

    return { job };
  });

  // PUT /api/jobs/:id
  fastify.put('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    const job = await Job.findOne({ _id: request.params.id, companyId: company._id });
    if (!job) return { error: 'Job not found' };
    Object.assign(job, request.body || {});
    await job.save();
    return { job };
  });

  // DELETE /api/jobs/:id
  fastify.delete('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    await Job.deleteOne({ _id: request.params.id, companyId: company._id });
    await Applicant.deleteMany({ jobId: request.params.id });
    return { success: true };
  });

  // GET /api/jobs/:id/applicants
  fastify.get('/:id/applicants', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const applicants = await Applicant.find({ jobId: request.params.id })
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    return { applicants };
  });

  // POST /api/jobs/:id/apply
  fastify.post('/:id/apply', {
    preHandler: async (req, rep) => fastify.authenticate(req, rep),
  }, async (request) => {
    const job = await Job.findById(request.params.id);
    if (!job) return { error: 'Job not found' };

    const existing = await Applicant.findOne({ jobId: job._id, userId: request.user.id });
    if (existing) return { error: 'Already applied' };

    const { resume } = request.body || {};
    await Applicant.create({ jobId: job._id, userId: request.user.id, resume: resume || null });
    return { success: true, message: 'Application submitted' };
  });
}
