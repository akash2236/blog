// Demo login credentials
export const DEMO_USER = {
  username: 'admin',
  password: 'password123',
  name: 'Alex Developer',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=150&q=80'
};

// Initial mock blog posts (realistic dev content)
export let posts = [
  {
    id: '1',
    title: 'Mastering React Server Components',
    content: 'React Server Components (RSC) represent a paradigm shift in how we build React applications. By rendering components on the server, we can significantly reduce the JavaScript bundle size sent to the client, leading to faster initial load times and improved performance. RSCs allow you to fetch data directly in your components, making your code cleaner and more maintainable. In this post, we will explore how to get started with RSCs, best practices for data fetching, and how to mix server and client components effectively to build fast, modern web applications.',
    author: 'Alex Developer',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString(), // 5 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5).toISOString()
  },
  {
    id: '2',
    title: 'The Art of Glassmorphism in Modern UI/UX',
    content: 'Glassmorphism has taken the design world by storm. Characterized by its translucent, frosted-glass appearance, dynamic multi-layered backgrounds, and subtle borders, it creates a sense of depth and modern elegance in user interfaces. To achieve a stunning glassmorphic effect, designers rely on CSS properties like backdrop-filter, gradients, and precise shadows. In this guide, we dive deep into the math behind visual refraction, color theory for light and dark glass designs, and how to combine glassmorphism with smooth animations to keep interfaces natural and organic.',
    author: 'Sarah Designer',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString(), // 4 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4).toISOString()
  },
  {
    id: '3',
    title: 'Building Scalable APIs with Node.js and Express',
    content: 'Express remains the de facto framework for building web APIs in the Node.js ecosystem. Its minimalist philosophy provides developers with full control over routing, middleware, and database integrations. However, as applications grow, keeping code organized and modular becomes a challenge. In this article, we will examine the controller-service repository pattern, custom global error handling middleware, request validation using schemas, and performance optimization techniques like caching and rate limiting to ensure your backend remains blazing fast and robust under high traffic loads.',
    author: 'John Backend',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString(), // 3 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3).toISOString()
  },
  {
    id: '4',
    title: 'Understanding CSS Grid and Flexbox Synergy',
    content: 'Many developers view Grid and Flexbox as competing technologies, but they are actually designed to work together harmoniously. Flexbox is ideal for one-dimensional layouts (either a row or a column), while CSS Grid excels in two-dimensional layouts (both rows and columns simultaneously). By nesting flex containers inside grid items, or vice versa, you can construct extremely complex, responsive, and beautiful layouts with clean, semantic markup. We will walk through real-world examples, from dashboard grids to dynamic navigation bars, to show you how to leverage their combined strengths.',
    author: 'Emily Frontend',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString(), // 2 days ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2).toISOString()
  },
  {
    id: '5',
    title: 'A Pragmatic Guide to Web Performance Optimization',
    content: 'Web performance is critical for user retention and SEO ranking. Even a one-second delay can cost you conversions. In this comprehensive guide, we discuss practical strategies for speeding up your web pages: lazy loading images, optimizing web fonts, using modern image formats like WebP, minifying CSS and JS files, and utilizing Content Delivery Networks (CDNs). We also look at measuring core web vitals using Lighthouse and Chrome User Experience reports to identify bottlenecks and systematically improve your page load speeds.',
    author: 'Alex Developer',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString(), // 1 day ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 1).toISOString()
  },
  {
    id: '6',
    title: 'Getting Started with WebSockets for Real-Time Apps',
    content: 'HTTP is a request-response protocol, which is excellent for static content but less ideal for real-time applications like chat rooms, collaborative documents, or live sports tickers. WebSockets provide a persistent, full-duplex communication channel over a single TCP connection, allowing the server to push updates to the client instantly. We will explore how to build a simple real-time application using Node.js and the ws library, handle connection lifecycle events, implement automatic reconnection, and handle scaling issues with Redis pub/sub.',
    author: 'John Backend',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString(), // 12 hours ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 12).toISOString()
  },
  {
    id: '7',
    title: 'Demystifying JavaScript Closures and Scope',
    content: 'Closures are one of the most powerful and fundamental concepts in JavaScript, yet they often confuse beginners. A closure is the combination of a function bundled together with references to its surrounding state (the lexical environment). In other words, a closure gives an inner function access to the outer function\'s scope even after the outer function has returned. In this tutorial, we will break down lexical scoping, examine practical use cases like data encapsulation, currying, and event handlers, and debug common closure-related memory leak issues.',
    author: 'Emily Frontend',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString(), // 6 hours ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 6).toISOString()
  }
];

// Functions to manipulate data since exports are read-only bindings in ESM
export const updatePostsList = (newPosts) => {
  posts = newPosts;
};

export const addPost = (post) => {
  posts.push(post);
  return post;
};

export const deletePostById = (id) => {
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    const deleted = posts[index];
    posts.splice(index, 1);
    return deleted;
  }
  return null;
};

export const updatePostById = (id, fields) => {
  const index = posts.findIndex(p => p.id === id);
  if (index !== -1) {
    posts[index] = {
      ...posts[index],
      ...fields,
      updatedAt: new Date().toISOString()
    };
    return posts[index];
  }
  return null;
};
