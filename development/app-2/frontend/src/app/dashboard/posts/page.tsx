import { PostsList } from '@/components/posts/posts-list';

export default function PostsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Posts</h1>
      <PostsList />
    </div>
  );
}
