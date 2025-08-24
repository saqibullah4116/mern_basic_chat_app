import React, { useState, useEffect, useRef } from "react";
import { useThemeStore } from "../store/useThemeStore";

const ThemeSelector = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  //-------------- theme state from zustand ----------------------
  const { theme, setTheme } = useThemeStore();

  const [currentTheme, setCurrentTheme] = useState(theme);

  useEffect(() => {
    setCurrentTheme(theme);
  }, [theme]);

  const themes = [
    "light",
    "dark", 
    "cupcake",
    "bumblebee",
    "emerald",
    "corporate",
    "synthwave",
    "retro",
    "cyberpunk",
    "valentine",
    "halloween",
    "garden",
    "forest",
    "aqua",
    "lofi",
    "pastel",
    "fantasy",
    "wireframe",
    "black",
    "luxury",
    "dracula",
    "cmyk",
    "autumn",
    "business",
    "acid",
    "lemonade",
    "night",
    "coffee",
    "winter",
    "dim",
    "nord",
    "sunset",
    "procyon",
    "abyss",
    "silk"
  ];

  // Filter themes based on search query
  const filteredThemes = themes.filter((theme) =>
    theme.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Handle theme change
  const handleThemeChange = (themeName) => {
    setTheme(themeName);
    setIsOpen(false);
    setSearchQuery(""); // Clear search when theme is selected
  };

  // Handle dropdown open/close
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      // Focus search input when opening dropdown
      setTimeout(() => {
        searchInputRef.current?.focus();
      }, 100);
    } else {
      // Clear search when closing
      setSearchQuery("");
    }
  };

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      setIsOpen(false);
      setSearchQuery("");
    }
  };

 const ColorPalette = ({ size = "small" }) => {
  const sizeClasses = size === "small" ? "w-2 h-2" : "w-3 h-3";

  return (
    <div className="grid grid-cols-2 gap-0.5">
      {["bg-primary", "bg-secondary", "bg-accent", "bg-neutral"].map((color, index) => (
        <div
          key={index}
          className={`${sizeClasses} ${color} rounded-sm`}
        />
      ))}
    </div>
  );
};
  return (
    <div className="relative ">
      <button
        onClick={toggleDropdown}
        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-base-200 hover:bg-base-300 transition-colors hover:cursor-pointer"
      >
        <ColorPalette />
        {/* <span className="text-sm font-medium capitalize">{currentTheme}</span> */}
        <svg
          className={`w-4 h-4 transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 9l-7 7-7-7"
          />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0.5 mt-2 w-38  border border-base-300 rounded-lg shadow-lg z-50 max-h-80 overflow-hidden">
          <div className="p-2">
            {/* Search Input */}
            <div className="relative mb-2">
              <input
                ref={searchInputRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Search themes..."
                className="w-full px-3 py-2 text-sm bg-base-200 border border-base-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary"
              />
              <svg
                className="absolute right-3 top-2.5 w-4 h-4 text-base-content/50"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>

            {/* Theme Header */}
            <div className="text-xs font-semibold text-base-content/70 px-2 py-1 mb-1 flex items-center justify-between">
              <span>Themes</span>
              <span className="text-xs text-base-content/50">
                {filteredThemes.length} of {themes.length}
              </span>
            </div>

            {/* Scrollable Themes List */}
            <div className="max-h-60 overflow-y-auto ">
              {filteredThemes.length > 0 ? (
                filteredThemes.map((themeName) => (
                  <button
                    key={themeName}
                    onClick={() => handleThemeChange(themeName)}
                    className={`w-full flex items-center gap-3  px-2 py-2 rounded-md hover:bg-base-200 transition-colors hover:cursor-pointer ${
                      currentTheme === themeName ? "bg-base-200" : ""
                    }`}
                  >
                    <div data-theme={themeName} >
                      <ColorPalette />
                    </div>
                    <span className="text-sm capitalize">{themeName}</span>
                    {currentTheme === themeName && (
                      <svg
                        className="w-4 h-4 ml-auto text-primary "
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                ))
              ) : (
                <div className="px-2 py-4 text-center text-sm text-base-content/50">
                  No themes found matching "{searchQuery}"
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Backdrop to close dropdown */}
      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
      )}
    </div>
  );
};

export default ThemeSelector;