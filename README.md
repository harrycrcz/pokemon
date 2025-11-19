# PokéDex 🎮

A fully functional Pokédex application built with React. Search, filter, and browse all 1025 Pokémon with pagination, loading skeletons, and a responsive design inspired by the classic Pokémon aesthetic.

**Live Demo:** [https://pokemon-henna-two.vercel.app/]

---

## ✨ Features

- **Search Functionality** - Search Pokémon by name with 500ms debounce for optimal performance
- **Type Filtering** - Filter Pokémon by type (Fire, Water, Grass, etc.)
- **Pagination** - Navigate through 20 Pokémon per page with Previous/Next buttons
- **Loading Skeletons** - Beautiful placeholder cards while data is being fetched
- **Responsive Design** - Mobile-first approach works perfectly on all screen sizes
- **Pokémon Classic Theme** - Inspired by original Pokémon red/yellow/blue color scheme
- **Real API Data** - Fetches live data from PokéAPI with 1025 Pokémon

---

## 🛠️ Technologies Used

- **React 18** - UI library with hooks (useState, useEffect, useRef)
- **Vite** - Lightning-fast build tool
- **Tailwind CSS 3** - Utility-first CSS framework
- **JavaScript ES6+** - Arrow functions, destructuring, async/await
- **PokéAPI** - Free Pokémon API for data
- **Vercel** - Deployment platform

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Pokemon/
│   │   ├── PokemonCard.jsx          # Individual pokemon card component
│   │   ├── PokemonSkeleton.jsx      # Loading skeleton placeholder
│   │   └── index.js                 # Exports
│   ├── Controls/
│   │   ├── SearchControls.jsx       # Search and filter inputs
│   │   ├── Pagination.jsx           # Previous/Next navigation
│   │   └── index.js                 # Exports
│   └── index.js                     # Main components export
├── App.jsx                          # Main app component
├── index.css                        # Tailwind directives
└── main.jsx                         # Entry point
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+)
- npm or yarn

### Installation

1. **Clone the repository**

```bash
git clone git clone https://github.com/harrycrcz/pokedex.git
cd pokedex
```

2. **Install dependencies**

```bash
npm install
```

3. **Start the development server**

```bash
npm run dev
```

4. **Open in your browser**

```
http://localhost:5173
```

---

## 📚 How to Use

1. **Search** - Type a Pokémon name in the search box (e.g., "Pikachu")
2. **Filter** - Select a type from the dropdown to filter by type
3. **Browse** - View Pokémon cards with images and type badges
4. **Paginate** - Use Previous/Next buttons to navigate through pages
5. **Combine** - Search and filter work together (e.g., find Fire-type Pokémon starting with "Char")

---

## 🎯 Key Concepts Implemented

### Custom Hooks & Component Architecture

- Separated concerns: Components are focused on display, not logic
- Reusable components (PokemonCard, PokemonSkeleton, etc.)
- Clean prop passing and composition

### React Hooks

- `useState` - Managing search, filters, pagination, loading states
- `useEffect` - Fetching data, resetting page on filter changes
- `useRef` - Debounce timeout management

### Performance Optimizations

- **Debounced Search** - 500ms delay prevents excessive API calls during typing
- **Pagination** - Only renders 20 items per page
- **Loading Skeletons** - Better UX while data loads
- **Memoization** - Efficient filtering and pagination logic

### API Integration

- **Async/Await** - Clean asynchronous data fetching
- **Promise.all()** - Fetch 1025+ Pokémon details concurrently
- **Error Handling** - Graceful fallbacks for failed requests

---

## 🔧 Build & Deploy

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Connect GitHub account
4. Select this repository
5. Click Deploy (automatic on every push!)

---

## 📖 Learning Outcomes

This project demonstrates:

- ✅ React fundamentals (components, hooks, state management)
- ✅ API integration and async JavaScript
- ✅ Component composition and reusability
- ✅ Responsive design with Tailwind CSS
- ✅ Git version control and GitHub workflow
- ✅ Deployment and production mindset
- ✅ Professional code organization and naming

---

## 🐛 Potential Enhancements

- Add favorites/bookmarking functionality
- Display detailed Pokémon stats (HP, Attack, Defense, etc.)
- Add sorting options (by name, number, type)
- Implement error boundaries for better error handling
- Add animations and transitions
- Dark mode toggle
- Unit tests with Jest

---

## 📝 License

This project is open source and available under the MIT License.

---

## 🙏 Acknowledgments

- **PokéAPI** - For providing free, comprehensive Pokémon data
- **React** & **Tailwind CSS** - Amazing tools for modern web development
- **Vercel** - For easy and fast deployment

---

**Built with ❤️ and lots of debugging** 🚀
