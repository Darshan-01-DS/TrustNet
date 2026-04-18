import Company from '../models/Company.js';
import Post from '../models/Post.js';

export default async function postRoutes(fastify) {

  // GET /api/posts
  fastify.get('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { posts: [] };

    const posts = await Post.find({ companyId: company._id }).sort({ sponsored: -1, createdAt: -1 });
    return { posts };
  });

  // GET /api/posts/feed — public feed
  fastify.get('/feed', async () => {
    const posts = await Post.find()
      .sort({ sponsored: -1, createdAt: -1 })
      .limit(50)
      .populate('companyId', 'name logo');
    return { posts };
  });

  // POST /api/posts
  fastify.post('/', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    if (!company) return { error: 'Company profile not found' };

    const { content, image, sponsored, budget } = request.body || {};
    if (!content) return { error: 'Post content is required' };

    const post = await Post.create({
      companyId: company._id,
      content,
      image: image || null,
      sponsored: sponsored || false,
      budget: budget || 0,
      views: 0,
      likes: 0,
    });

    return { post };
  });

  // PUT /api/posts/:id
  fastify.put('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    const post = await Post.findOne({ _id: request.params.id, companyId: company._id });
    if (!post) return { error: 'Post not found' };
    Object.assign(post, request.body || {});
    await post.save();
    return { post };
  });

  // DELETE /api/posts/:id
  fastify.delete('/:id', {
    preHandler: async (req, rep) => fastify.authorizeCompany(req, rep),
  }, async (request) => {
    const company = await Company.findOne({ ownerId: request.user.id });
    await Post.deleteOne({ _id: request.params.id, companyId: company._id });
    return { success: true };
  });

  // POST /api/posts/:id/like
  fastify.post('/:id/like', {
    preHandler: async (req, rep) => fastify.authenticate(req, rep),
  }, async (request) => {
    const post = await Post.findByIdAndUpdate(
      request.params.id,
      { $inc: { likes: 1 } },
      { new: true }
    );
    return { post };
  });

  // POST /api/posts/:id/view — public
  fastify.post('/:id/view', async (request) => {
    const post = await Post.findByIdAndUpdate(
      request.params.id,
      { $inc: { views: 1 } },
      { new: true }
    );
    return { post };
  });
}
