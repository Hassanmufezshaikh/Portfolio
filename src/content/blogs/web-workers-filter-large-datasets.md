---
title: "How to Use Web Workers to Filter Large Datasets Without Freezing Your UI"
tag: "JavaScript"
date: "Oct 2024"
readTime: "5 min"
excerpt: "Offload heavy filtering to Web Workers to keep your UI responsive — a practical guide to background processing in the browser."
image: "https://cdn-images-1.medium.com/max/1024/1*sqWbaO5AQe47JhLkVivbiA.png"
medium: "https://medium.com/@mohdkhan.mk99/how-to-use-web-workers-to-filter-large-datasets-without-freezing-your-ui-d6c146e1144f"
---

Processing large datasets on the main thread blocks UI interactions. Web Workers enable background processing in separate threads, keeping the application responsive.

## What Are Web Workers?

Web Workers run scripts in background threads separate from the main UI thread, preventing long-running tasks from blocking the interface.

## When to Use Web Workers

- Large datasets (filtering/sorting thousands of objects)
- Complex calculations (financial computations, image processing)
- Long-running operations (analytics, big data manipulation, video encoding)

## Creating the Web Worker

Create `blogFilterWorker.js`:

```javascript
self.onmessage = function (event) {
  const { blogs, searchTerm } = event.data;

  const filteredBlogs = blogs.filter((blog) => {
    return (
      blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.author.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      blog.tags.some((tag) =>
        tag.toLowerCase().includes(searchTerm.toLowerCase())
      )
    );
  });

  self.postMessage(filteredBlogs);
};
```

## Integrating in Your Component

```javascript
const worker = new Worker("blogFilterWorker.js");

worker.onmessage = function (event) {
  const filteredBlogs = event.data;
  displayFilteredBlogs(filteredBlogs);
};

function handleSearch(searchTerm, blogs) {
  worker.postMessage({ blogs, searchTerm });
}
```

## Triggering the Search

```javascript
const handleInputChange = (e) => {
  const searchTerm = e.target.value;
  setSearchTerm(searchTerm);
  handleSearch(searchTerm, blogs);
};
```

Web Workers are essential tools for computationally intensive tasks, ensuring UI responsiveness while processing large datasets.
