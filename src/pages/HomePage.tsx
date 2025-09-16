import PostCard from "@/components/posts/PostCard";
export default function HomePage() {
  return (
    <>
      <PostCard
        title="First Post"
        image="https://images.unsplash.com/photo-1636690598773-c50645a47aeb?q=80&w=1471&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
        author="fcl00"
      >
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard
        title="First Post"
        image="https://images.unsplash.com/photo-1704072386444-f648652392cc?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      >
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard
        title="First Post"
        author="fcl00"
        image="https://plus.unsplash.com/premium_photo-1671593352682-9823b2d22dfc?q=80&w=627&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
      >
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard title="First Post" author="fcl00">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard title="First Post">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard title="First Post">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard title="First Post">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
      <PostCard title="First Post">
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit.</p>
      </PostCard>
    </>
  );
}
