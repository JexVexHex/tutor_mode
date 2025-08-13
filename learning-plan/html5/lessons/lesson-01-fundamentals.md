# Lesson 1: HTML5 Fundamentals

## Learning Objectives
- Understand what HTML5 is and its importance
- Learn about semantic elements and their benefits
- Master basic document structure
- Understand the DOCTYPE declaration

## What is HTML5?

HTML5 is the latest version of the HyperText Markup Language, the standard markup language for creating web pages and web applications. It was officially released in 2014 and represents a major evolution from previous versions.

### Key Improvements in HTML5:

1. **Semantic Elements**: New elements that clearly define their content
2. **Multimedia Support**: Native audio and video elements
3. **Canvas & SVG**: Graphics and animations
4. **Form Enhancements**: New input types and validation
5. **Accessibility**: Better screen reader support
6. **Mobile Support**: Responsive design features

## Semantic Elements

Semantic elements clearly describe their meaning to both the browser and the developer. They make your code more readable and accessible.

### Common Semantic Elements:

```html
<header>     <!-- Defines a header for a document or section -->
<nav>        <!-- Defines navigation links -->
<main>       <!-- Specifies the main content of a document -->
<section>    <!-- Defines a section in a document -->
<article>    <!-- Defines an article -->
<aside>      <!-- Defines content aside from the page content -->
<footer>     <!-- Defines a footer for a document or section -->
```

## Document Structure

Every HTML5 document follows a specific structure:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>My HTML5 Page</title>
</head>
<body>
    <header>
        <h1>Page Title</h1>
        <nav>
            <ul>
                <li><a href="#home">Home</a></li>
                <li><a href="#about">About</a></li>
            </ul>
        </nav>
    </header>
    
    <main>
        <section>
            <h2>Main Content</h2>
            <p>Your content here...</p>
        </section>
    </main>
    
    <footer>
        <p>&copy; 2024 My Website</p>
    </footer>
</body>
</html>
```

## DOCTYPE Declaration

The `<!DOCTYPE html>` declaration tells the browser that this is an HTML5 document. It must be the very first line of your HTML file.

## Meta Tags

Essential meta tags for modern web development:

```html
<meta charset="UTF-8">  <!-- Character encoding -->
<meta name="viewport" content="width=device-width, initial-scale=1.0">  <!-- Mobile responsiveness -->
<meta name="description" content="Page description">  <!-- SEO -->
<meta name="keywords" content="HTML5, web development">  <!-- SEO -->
```

## Practice Exercise

Create a simple HTML5 document structure for a blog post. Include:
- Proper DOCTYPE declaration
- Semantic elements (header, nav, main, article, footer)
- Meta tags for SEO
- A title and heading structure

## Key Takeaways

1. HTML5 introduces semantic elements that improve code readability and accessibility
2. The DOCTYPE declaration is essential for proper rendering
3. Meta tags help with SEO and mobile responsiveness
4. Semantic structure makes your content more meaningful to browsers and assistive technologies

## Next Steps

In the next lesson, we'll explore content elements like text formatting, lists, tables, and forms.
