interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
}

const SearchBar = ({ value, onChange, resultCount }: SearchBarProps) => (
  <div className="max-w-2xl mx-auto mb-8">
    <div className="relative">
      <span className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 text-sm select-none">
        /
      </span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="search users..."
        className="w-full bg-zinc-900 border border-zinc-800 focus:border-amber-400 rounded-none
                   pl-8 pr-4 py-3 text-sm text-zinc-200 placeholder:text-zinc-600
                   outline-none transition-colors duration-200"
      />
      {value && (
        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-zinc-500">
          {resultCount} found
        </span>
      )}
    </div>
  </div>
);

export default SearchBar