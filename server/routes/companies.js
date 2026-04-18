import Company from '../models/Company.js';
import Post from '../models/Post.js';
import Event from '../models/Event.js';
import Job from '../models/Job.js';
import Applicant from '../models/Applicant.js';

const auth = (fastify) => async (req, rep) => fastify.authorizeCompany(req, rep);

export default async function companyRoutes(fastify) {

  // GET /api/companies/me
  fastify.get('/me', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { error: 'Company profile not found' };

    const [postCount, activeEventCount, jobIds] = await Promise.all([
      Post.countDocuments({ companyId: company._id }),
      Event.countDocuments({ companyId: company._id, status: { $in: ['upcoming', 'live'] } }),
      Job.find({ companyId: company._id }).select('_id'),
    ]);

    const jobIdList = jobIds.map(j => j._id);
    const totalApplicants = await Applicant.countDocuments({ jobId: { $in: jobIdList } });

    return {
      company: {
        ...company.toObject(),
        stats: {
          totalPosts: postCount,
          activeEvents: activeEventCount,
          totalDocuments: company.documents?.length || 0,
          totalApplicants,
          totalJobs: jobIdList.length,
        },
      },
    };
  });

  // PUT /api/companies/me
  fastify.put('/me', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const { name, website, industry, ownerName } = request.body || {};
    const company = await Company.findOneAndUpdate(
      { ownerId: request.user.id },
      {
        ...(name && { name }),
        ...(website !== undefined && { website }),
        ...(industry !== undefined && { industry }),
        ...(ownerName && { ownerName }),
      },
      { new: true }
    );
    return { company };
  });

  // POST /api/companies/me/logo
  fastify.post('/me/logo', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const { logo } = request.body || {};
    if (!logo) return { error: 'Logo data required' };
    const company = await Company.findOneAndUpdate(
      { ownerId: request.user.id },
      { logo },
      { new: true }
    );
    return { company };
  });

  // POST /api/companies/me/documents
  fastify.post('/me/documents', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const { name, url } = request.body || {};
    if (!name || !url) return { error: 'Document name and url required' };
    const company = await Company.findOneAndUpdate(
      { ownerId: request.user.id },
      { $push: { documents: { name, url, uploadedAt: new Date() } } },
      { new: true }
    );
    return { company };
  });

  // DELETE /api/companies/me/documents/:docId
  fastify.delete('/me/documents/:docId', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOneAndUpdate(
      { ownerId: request.user.id },
      { $pull: { documents: { _id: request.params.docId } } },
      { new: true }
    );
    return { company };
  });
}
