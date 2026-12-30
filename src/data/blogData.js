export const blogPosts = 
    [
  {
    id: 1,
    title: "Building Scalable React Applications",
    excerpt: "Learn the best practices for building maintainable and scalable React applications with modern tooling and architecture patterns.",
    content: `
      <h2>Introduction</h2>
      <p>Building scalable React applications requires careful planning and adherence to best practices. In this article, we'll explore the key principles that will help you create maintainable and performant applications.</p>
      
      <h2>Component Architecture</h2>
      <p>The foundation of a scalable React application lies in its component architecture. Follow these principles:</p>
      <ul>
        <li>Keep components small and focused on a single responsibility</li>
        <li>Use composition over inheritance</li>
        <li>Separate presentational and container components</li>
        <li>Implement proper prop validation with TypeScript or PropTypes</li>
      </ul>
      
      <h2>State Management</h2>
      <p>As your application grows, state management becomes crucial. Consider using:</p>
      <ul>
        <li>Context API for simple state sharing</li>
        <li>Redux or Zustand for complex global state</li>
        <li>React Query for server state management</li>
      </ul>
      
      <h2>Code Organization</h2>
      <p>Organize your code in a way that scales with your team and project:</p>
      <ul>
        <li>Feature-based folder structure</li>
        <li>Shared components library</li>
        <li>Utility functions and hooks separation</li>
        <li>Consistent naming conventions</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Building scalable React applications is an ongoing process. By following these best practices and continuously refactoring your code, you'll create applications that are easier to maintain and extend.</p>
    `,
    date: "Dec 10, 2024",
    readTime: "5 min read",
    category: "React",
    author: "Your Name"
  },
  {
    id: 2,
    title: "Mastering TypeScript in 2024",
    excerpt: "A comprehensive guide to advanced TypeScript features and how to leverage them in your projects for better type safety.",
    content: `
      <h2>Why TypeScript?</h2>
      <p>TypeScript has become the de facto standard for building robust JavaScript applications. It provides static type checking, better IDE support, and catches errors before runtime.</p>
      
      <h2>Advanced Types</h2>
      <p>Master these advanced TypeScript features:</p>
      <ul>
        <li>Generics for reusable type-safe code</li>
        <li>Union and intersection types</li>
        <li>Conditional types for complex type logic</li>
        <li>Mapped types for transforming existing types</li>
      </ul>
      
      <h2>Type Guards</h2>
      <p>Type guards help TypeScript narrow down types in conditional blocks:</p>
      <ul>
        <li>typeof type guards</li>
        <li>instanceof type guards</li>
        <li>Custom type guard functions</li>
        <li>Discriminated unions</li>
      </ul>
      
      <h2>Best Practices</h2>
      <p>Follow these TypeScript best practices:</p>
      <ul>
        <li>Enable strict mode in tsconfig.json</li>
        <li>Avoid using 'any' type</li>
        <li>Use interface over type when possible</li>
        <li>Leverage utility types (Partial, Pick, Omit, etc.)</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>TypeScript is a powerful tool that can significantly improve your development experience and code quality. Take the time to learn its advanced features and your projects will benefit greatly.</p>
    `,
    date: "Dec 5, 2024",
    readTime: "8 min read",
    category: "TypeScript",
    author: "Your Name"
  },
  {
    id: 3,
    title: "CSS Grid vs Flexbox: When to Use What",
    excerpt: "Understanding the differences between CSS Grid and Flexbox and choosing the right layout system for your needs.",
    content: `
      <h2>Introduction</h2>
      <p>CSS Grid and Flexbox are both powerful layout systems, but they serve different purposes. Understanding when to use each will make your CSS more efficient and maintainable.</p>
      
      <h2>Flexbox: One-Dimensional Layouts</h2>
      <p>Flexbox is designed for one-dimensional layouts - either rows or columns:</p>
      <ul>
        <li>Navigation bars</li>
        <li>Card layouts in a row</li>
        <li>Centering content</li>
        <li>Equal height columns</li>
      </ul>
      
      <h2>CSS Grid: Two-Dimensional Layouts</h2>
      <p>CSS Grid excels at two-dimensional layouts with both rows and columns:</p>
      <ul>
        <li>Page layouts with header, sidebar, main content, and footer</li>
        <li>Image galleries</li>
        <li>Complex dashboard layouts</li>
        <li>Magazine-style layouts</li>
      </ul>
      
      <h2>Combining Both</h2>
      <p>Often, the best solution is to use both:</p>
      <ul>
        <li>Use Grid for the overall page layout</li>
        <li>Use Flexbox for component internals</li>
        <li>Nest Flexbox containers within Grid cells</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Both Flexbox and CSS Grid are essential tools in modern web development. Use Flexbox for one-dimensional layouts and CSS Grid for two-dimensional layouts, and don't be afraid to combine them!</p>
    `,
    date: "Nov 28, 2024",
    readTime: "6 min read",
    category: "CSS",
    author: "Your Name"
  }
];