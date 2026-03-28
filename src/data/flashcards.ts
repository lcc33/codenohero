export interface Flashcard {
  id: string;
  title: string;
  code: string;
  tip?: string;
  explanation: {
    summary: string;
    details: string[];
    example?: string;
    exampleLabel?: string;
    gotcha?: string;
  };
}

export interface Lesson {
  id: string;
  slug: string;
  label: string;
  emoji: string;
  tagline: string;
  accentColor: string;
  cards: Flashcard[];
}

export const lessons: Lesson[] = [
  {
    id: 'html',
    slug: 'html',
    label: 'HTML',
    emoji: '🏗️',
    tagline: 'Structure of the Web',
    accentColor: '#FF6B35',
    cards: [
      { 
        id: 'h1', title: 'Basic Structure', code: `<!DOCTYPE html>\n<html>\n  <head>...</head>\n  <body>...</body>\n</html>`,
        explanation: {
          summary: 'Every HTML page requires a foundational structure to display correctly in browsers.',
          details: [
            '`<!DOCTYPE html>` tells the browser to use standard HTML5.',
            '`<html>` wraps the entire document.',
            '`<head>` holds invisible settings (like title and CSS).',
            '`<body>` holds everything the user actually sees.'
          ],
          gotcha: 'Forgetting `<!DOCTYPE html>` triggers quirks mode, breaking your CSS layouts.'
        }
      },
      { 
        id: 'h2', title: 'Headings', code: `<h1>Title</h1>\n<h2>Subtitle</h2>\n...\n<h6>Smallest</h6>`,
        explanation: {
          summary: 'Headings establish the hierarchy and structure of your content.',
          details: [
            '`<h1>` is the main title. You should only have one per page.',
            '`<h2>` to `<h6>` are subheadings. Always use them in order without skipping levels.'
          ],
          example: `<h1>My Blog</h1>\n<h2>Latest Posts</h2>\n<h3>How to write HTML</h3>`,
          gotcha: 'Never use headings just to make text bold or big. Screen readers rely on them for navigation.'
        }
      },
      { 
        id: 'h3', title: 'Paragraphs & Breaks', code: `<p>Text here</p>\n<br /> <!-- line break -->`,
        explanation: {
          summary: 'These elements handle standard blocks of text and manual line breaks.',
          details: [
            '`<p>` defines a paragraph and automatically adds space before and after.',
            '`<br />` forces a line break without starting a new paragraph.'
          ],
          gotcha: 'Avoid using multiple `<br>` tags to create spacing. Use CSS padding or margin instead.'
        }
      },
      { 
        id: 'h4', title: 'Links', code: `<a href="https://anime.com">\n  Visit Anime!\n</a>`,
        explanation: {
          summary: 'The anchor tag (`<a>`) connects webpages together via hyperlinks.',
          details: [
            'The `href` attribute specifies the destination URL.',
            'Text between the opening and closing tags is clickable.',
            'Use `target="_blank"` to open links in a new tab.'
          ],
          example: `<a href="/about" target="_blank">About Us</a>`,
        }
      },
      { 
        id: 'h5', title: 'Images', code: `<img\n  src="anime.png"\n  alt="Anime Pic"\n/>`,
        explanation: {
          summary: 'The `<img>` tag embeds an image into the document.',
          details: [
            '`src` points to the image file location.',
            '`alt` describes the image for screen readers and displays if the image fails to load.',
            'It is a self-closing tag, meaning it has no closing `</img>`.'
          ],
          gotcha: 'Missing alt text is a major accessibility violation!'
        }
      },
      { 
        id: 'h6', title: 'Lists', code: `<ul>\n  <li>Unordered</li>\n</ul>\n<ol>\n  <li>Ordered</li>\n</ol>`,
        explanation: {
          summary: 'Lists organize items in bulleted (unordered) or numbered (ordered) formats.',
          details: [
            '`<ul>` creates a bulleted list.',
            '`<ol>` creates a numbered list.',
            '`<li>` (list item) must be a direct child of `<ul>` or `<ol>`.'
          ]
        }
      },
      { 
        id: 'h7', title: 'Tables', code: `<table>\n  <tr>\n    <td>Cell</td>\n  </tr>\n</table>`,
        explanation: {
          summary: 'Tables display data in a structured grid of rows and columns.',
          details: [
            '`<table>` wraps the tabular data.',
            '`<tr>` creates a new Table Row.',
            '`<td>` creates a Table Data instance (a cell).',
            'Use `<th>` for table headers instead of `<td>`.'
          ],
          example: `<table>\n  <tr>\n    <th>Name</th>\n  </tr>\n  <tr>\n    <td>Goku</td>\n  </tr>\n</table>`,
          gotcha: 'Do not use tables for page layouts! They are strictly for structured data.'
        }
      },
      { 
        id: 'h8', title: 'Forms', code: `<form>\n  <input type="text" />\n  <button>Send</button>\n</form>`,
        explanation: {
          summary: 'Forms let users submit data (like text or passwords) to a server.',
          details: [
            '`<form>` acts as the container for inputs.',
            '`<input>` can change type (text, password, checkbox, etc.).',
            '`<button>` triggers the form submission.'
          ],
          gotcha: 'A `<button>` inside a `<form>` will submit and refresh the page by default unless you prevent it with JavaScript.'
        }
      },
      { 
        id: 'h9', title: 'Comments', code: `<!-- This is a comment -->`,
        explanation: {
          summary: 'Comments let you leave notes in the code that browsers ignore.',
          details: [
            'Helpful for explaining complex code to your future self or teammates.',
            'Useful for temporarily disabling chunks of HTML while debugging.'
          ],
          gotcha: 'Comments are still visible to anyone who inspects the page source. Don\'t put secrets here!'
        }
      },
      { 
        id: 'h10', title: 'Semantic Tags', code: `<header> <nav> <main>\n<section> <article>\n<footer>`,
        explanation: {
          summary: 'Semantic tags describe their meaning to both the machine and developer.',
          details: [
            'They act exactly like `<div>` tags, but with explicit meaning.',
            'Improves SEO and accessibility.',
            '`<main>` should contain the primary content of your document.'
          ]
        }
      },
      { 
        id: 'h11', title: 'Alt Text', code: `<img\n  src="character.png"\n  alt="Hero smiling"\n/>`, tip: 'Always add alt text for accessibility!',
        explanation: {
          summary: 'Alt text describes an image for disabled users driving accessibility.',
          details: [
            'Screen readers read this text out loud.',
            'If the image link breaks, this text appears instead.',
            'Keep it descriptive but concise.'
          ],
          gotcha: 'Use `alt=""` for purely decorative images so screen readers skip them completely.'
        }
      },
      { 
        id: 'h12', title: 'Meta Tags', code: `<meta charset="UTF-8" />\n<meta name="viewport"\n  content="width=device-width" />`,
        explanation: {
          summary: 'Meta tags provide essential metadata about the HTML document.',
          details: [
            '`charset="UTF-8"` ensures special characters and emojis display correctly.',
            'The viewport meta tag makes your website responsive on mobile devices.'
          ],
          gotcha: 'If you forget the viewport meta tag, your site will look like a tiny desktop site on phones.'
        }
      },
    ],
  },
  {
    id: 'css',
    slug: 'css',
    label: 'CSS',
    emoji: '🎨',
    tagline: 'Style Like a Hero',
    accentColor: '#00FFCC',
    cards: [
      { 
        id: 'c1', title: 'Selectors', code: `p { ... }        /* element */\n.class { ... }   /* class */\n#id { ... }      /* ID */`,
        explanation: {
          summary: 'Selectors determine which HTML elements your CSS rules target.',
          details: [
            'Element selectors target all tags of a type (e.g., all `p` tags).',
            'Class selectors (`.`) target elements with a specific class attribute.',
            'ID selectors (`#`) target a single element with a specific ID.'
          ],
          gotcha: 'IDs are highly specific and hard to override. Rely on classes for mostly all your styling.'
        }
      },
      { 
        id: 'c2', title: 'Colors', code: `color: red;\nbackground: #00ffcc;\ncolor: rgb(0, 255, 204);`,
        explanation: {
          summary: 'You can assign colors using keywords, hex codes, or functional notations.',
          details: [
            '`color` changes the text color.',
            '`background` changes the element\'s background.',
            'Use `rgba(R, G, B, alpha)` or `transparent` for semi-transparent colors.'
          ]
        }
      },
      { 
        id: 'c3', title: 'Box Model', code: `margin: 10px;\npadding: 20px;\nborder: 1px solid #000;`,
        explanation: {
          summary: 'The Box Model dictates how space is added around and inside elements.',
          details: [
            '`padding` is space INSIDE the boundary.',
            '`border` is the boundary itself.',
            '`margin` is space OUTSIDE the boundary, pushing other elements away.'
          ],
          gotcha: 'By default, padding and borders expand the element\'s size beyond its defined width.'
        }
      },
      { 
        id: 'c4', title: 'Font & Text', code: `font-size: 2rem;\nfont-family: 'Fira Mono', mono;\ntext-align: center;`,
        explanation: {
          summary: 'CSS controls typography rendering and alignment.',
          details: [
            '`font-size` adjusts text scale (`rem` is recommended over `px`).',
            '`font-family` sets the typeface with fallbacks.',
            '`text-align` aligns inline content (left, right, center, justify).'
          ]
        }
      },
      { 
        id: 'c5', title: 'Flexbox', code: `display: flex;\njustify-content: center;\nalign-items: center;`,
        explanation: {
          summary: 'Flexbox is a 1-dimensional layout system for aligning items in rows or columns.',
          details: [
            '`display: flex` turns children into flex items.',
            '`justify-content` aligns items along the main axis (usually horizontal).',
            '`align-items` aligns items along the cross axis (usually vertical).'
          ],
          example: `.container {\n  display: flex;\n  flex-direction: column;\n  gap: 10px;\n}`
        }
      },
      { 
        id: 'c6', title: 'Grid', code: `display: grid;\ngrid-template-columns: 1fr 2fr;\ngap: 1rem;`,
        explanation: {
          summary: 'CSS Grid is a powerful 2-dimensional layout system.',
          details: [
            '`display: grid` enables a grid formatting context.',
            '`grid-template-columns` defines column sizes (`fr` distributes available space).',
            '`gap` adds spacing between rows and columns simultaneously.'
          ]
        }
      },
      { 
        id: 'c7', title: 'Positioning', code: `position: relative;\ntop: 10px;\nleft: 20px;\nz-index: 2;`,
        explanation: {
          summary: 'Positioning removes or offsets elements from normal flow.',
          details: [
            '`relative` moves it from its normal position, leaving a gap where it used to be.',
            '`absolute` removes it entirely from normal flow, positioning it relative to the nearest positioned parent.',
            '`fixed` anchors it to the browser window.'
          ],
          gotcha: 'An absolutely positioned element will size normally unless a parent element uses `position: relative`.'
        }
      },
      { 
        id: 'c8', title: 'Pseudo-classes', code: `a:hover { color: #0ff; }\nli:first-child { ... }\np:nth-child(2) { ... }`,
        explanation: {
          summary: 'Pseudo-classes style elements based on their state or position in the tree.',
          details: [
            '`:hover` activates when the mouse is over the element.',
            '`:first-child` targets the very first child of a parent.',
            '`:nth-child(n)` targets a specific instance by numeric index.'
          ]
        }
      },
      { 
        id: 'c9', title: 'Media Queries', code: `@media (max-width: 600px) {\n  .hero { font-size: 1.5rem; }\n}`,
        explanation: {
          summary: 'Media queries apply CSS styles based on device characteristics like screen width.',
          details: [
            'They are the foundation of responsive design.',
            '`max-width` applies styles to screens smaller than the value.',
            '`min-width` applies styles to screens larger than the value.'
          ],
          gotcha: 'Always place media queries at the bottom of your stylesheet so they properly override earlier rules.'
        }
      },
      { 
        id: 'c10', title: 'Transitions', code: `transition: all 0.3s ease;\n\n/* or specific */\ntransition: color 0.2s;`,
        explanation: {
          summary: 'Transitions create smooth animations when property values change (like on hover).',
          details: [
            'Specify the property to animate (or `all`).',
            'Specify the duration (e.g., `0.3s`).',
            'Specify the timing function (e.g., `ease` or `linear`).'
          ],
          gotcha: 'Don\'t use `all` if you only need one property to change. It can decrease browser performance.'
        }
      },
      { 
        id: 'c11', title: 'Animations', code: `@keyframes pop {\n  from { transform: scale(0); }\n  to   { transform: scale(1); }\n}`,
        explanation: {
          summary: 'Keyframes let you build multi-step animations that run on load or trigger.',
          details: [
            '`@keyframes` defines the animation steps.',
            'Use the `animation` property to assign keyframes to an element.',
            'You can use percentages (`0%`, `50%`, `100%`) instead of `from`/`to`.'
          ],
          example: `.box {\n  animation: pop 0.5s ease forward;\n}`
        }
      },
      { 
        id: 'c12', title: 'CSS Variables', code: `:root {\n  --accent: #00ffcc;\n}\np { color: var(--accent); }`, tip: 'Variables make theming a breeze!',
        explanation: {
          summary: 'CSS Variables allow you to store values and reuse them throughout your stylesheet.',
          details: [
            'Define them inside `:root` to make them globally accessible.',
            'They start with two dashes (`--`).',
            'Access them using the `var()` function.'
          ]
        }
      },
    ],
  },
  {
    id: 'js',
    slug: 'js',
    label: 'JavaScript',
    emoji: '⚡',
    tagline: 'Unleash the Power',
    accentColor: '#F7DF1E',
    cards: [
      { 
        id: 'j1', title: 'Variables', code: `let x = 5;\nconst name = "Naruto";\nvar old = "avoid this";`,
        explanation: {
          summary: 'Variables are containers for storing simple memory values.',
          details: [
            '`const` is for values that will never be reassigned.',
            '`let` is for values that can change over time.',
            '`var` is an outdated legacy keyword. Avoid using it.'
          ]
        }
      },
      { 
        id: 'j2', title: 'Functions', code: `function greet(name) {\n  return "Hi " + name;\n}`,
        explanation: {
          summary: 'Functions are reusable blocks of code that perform specific tasks.',
          details: [
            'Use arguments (`name`) to pass data into the function.',
            'Use `return` to spit out the generated result back to the caller.'
          ],
          gotcha: 'If a function has no `return` statement, it automatically returns `undefined`.'
        }
      },
      { 
        id: 'j3', title: 'Arrow Functions', code: `const add = (a, b) => a + b;\nconst greet = name =>\n  \`Hello \${name}!\`;`,
        explanation: {
          summary: 'Arrow functions provide a more concise syntax for writing functions.',
          details: [
            'If there is only one expression, the `return` keyword is implicit.',
            'If there is only one argument, you can omit the parentheses around it.'
          ],
          gotcha: 'Arrow functions do not bind their own `this` context, which behaves differently from traditional functions.'
        }
      },
      { 
        id: 'j4', title: 'Console & Debug', code: `console.log("Hello!");\nconsole.warn("Watch out!");\nconsole.error("Oops!");`, tip: 'Debug like a ninja!',
        explanation: {
          summary: 'Console methods print messages to the browser developer tools.',
          details: [
            '`console.log()` is your standard debugging tool.',
            '`console.error()` prints in red and provides a stack trace.',
            '`console.table()` formats arrays of objects into neat tables.'
          ]
        }
      },
      { 
        id: 'j5', title: 'Conditionals', code: `if (hp > 10) {\n  attack();\n} else {\n  flee();\n}`,
        explanation: {
          summary: 'Conditionals execute different blocks of code based on true/false evaluations.',
          details: [
            'The code inside the `if` block only runs if the expression is truthy.',
            'The `else` block serves as a fallback.',
            'You can chain multiple checks using `else if`.'
          ]
        }
      },
      { 
        id: 'j6', title: 'Loops', code: `for (let i = 0; i < 5; i++) {\n  console.log(i);\n}\narray.forEach(item => ...)`,
        explanation: {
          summary: 'Loops repeat a block of code multiple times until a condition is met.',
          details: [
            'A `for` loop is great for repeating something a set number of times.',
            '`forEach()` is a method specifically designed to loop over arrays.',
            'You also have `while` loops for repeating while a statement remains true.'
          ]
        }
      },
      { 
        id: 'j7', title: 'Arrays', code: `const heroes = ["Deku", "Goku"];\nheroes.push("Naruto");\nheroes.length; // 3`,
        explanation: {
          summary: 'Arrays are ordered lists that hold multiple values in a single variable.',
          details: [
            'Items are accessed via zero-based indexes (`heroes[0]` gets "Deku").',
            '`push()` adds items to the end.',
            '`length` tells you how many items are in the array.'
          ]
        }
      },
      { 
        id: 'j8', title: 'Objects', code: `const hero = {\n  name: "Deku",\n  quirk: "One For All",\n};`,
        explanation: {
          summary: 'Objects map keys to values, creating structured data models.',
          details: [
            'Keys are strings (or symbols) and values can be any data type.',
            'Access properties using dot notation (`hero.name`) or bracket notation (`hero["name"]`).'
          ]
        }
      },
      { 
        id: 'j9', title: 'Array Methods', code: `arr.map(x => x * 2);\narr.filter(x => x > 1);\narr.find(x => x === 5);`,
        explanation: {
          summary: 'JavaScript arrays contain built-in methods for data transformation.',
          details: [
            '`map()` returns a totally new array modified by the provided function.',
            '`filter()` returns a new array containing only matching items.',
            '`find()` returns the very first item that matches.'
          ],
          gotcha: '`map()` and `filter()` return new arrays, they do not mutate the original array.'
        }
      },
      { 
        id: 'j10', title: 'Template Literals', code: `const msg = \`Hello, \${name}!\`;\nconst html = \`\n  <p>\${content}</p>\`;`,
        explanation: {
          summary: 'Template literals are highly flexible string wrappers using backticks.',
          details: [
            'They allow you to interpolate variables using `${}` inside strings.',
            'They support multi-line text without requiring manual line breaks (`\\n`).'
          ]
        }
      },
      { 
        id: 'j11', title: 'Events', code: `btn.addEventListener(\n  "click",\n  (e) => { ... }\n);`,
        explanation: {
          summary: 'Events fire when a user interacts with the page (clicks, typing, scrolling).',
          details: [
            '`addEventListener` attaches an event listener to an element.',
            'The callback function automatically receives an event object (`e`).',
            '`e.preventDefault()` is used to stop default browser behaviors (like page reloads on forms).'
          ]
        }
      },
      { 
        id: 'j12', title: 'DOM Selectors', code: `document.getElementById("id");\ndocument.querySelector(".cls");\ndocument.querySelectorAll("p");`,
        explanation: {
          summary: 'DOM Selectors query the page and fetch HTMLElements so JS can interact with them.',
          details: [
            '`querySelector` returns the first matching element using CSS-style selectors.',
            '`querySelectorAll` returns a list of all matching elements.'
          ],
          example: `const title = document.querySelector('h1.title');\ntitle.textContent = "New text!";`
        }
      },
      { 
        id: 'j13', title: 'Fetch API', code: `const data = await fetch(url);\nconst json = await data.json();\nconsole.log(json);`,
        explanation: {
          summary: 'The Fetch API requests data asynchronously over the network.',
          details: [
            '`fetch()` returns a Promise.',
            '`await` pauses execution until the Promise resolves.',
            'You must extract the body payload by calling `.json()` text formatting.'
          ],
          gotcha: '`fetch()` only throws an error if the network itself fails. 404 and 500 status codes still resolve normally!'
        }
      },
    ],
  },
];
