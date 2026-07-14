import { memo } from "react";
import { Search } from "lucide-react";

function SearchBar({ searchTerm, onSearchChange, activeTab, tabs, onTabChange }) {
  return (
    <section className="socialhub-toolbar">
      <div className="search-field">
        <Search size={18} />
        <input
          aria-label="Search social content"
          placeholder="Search posts, people, or topics"
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="community-tabs" role="tablist" aria-label="Social sections">
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab}
            className={activeTab === tab ? "active" : ""}
            onClick={() => onTabChange(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
    </section>
  );
}

export default memo(SearchBar);
