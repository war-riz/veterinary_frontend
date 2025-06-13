function AuthInput({ 
  label, 
  type, 
  value, 
  onChange, 
  error, 
  placeholder, 
  disabled = false,
  required = false,
  helperText 
}) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-600 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        className={`w-full px-4 py-2 text-gray-900 rounded-xl border transition-colors duration-200 focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-300 focus:ring-red-500 bg-red-50'
            : 'border-gray-300 focus:ring-green-500 hover:border-gray-400'
        } ${
          disabled 
            ? 'bg-gray-100 text-gray-500 cursor-not-allowed' 
            : 'bg-white hover:bg-gray-50'
        }`}
      />
      
      {/* Helper text */}
      {helperText && !error && (
        <p className="text-xs text-gray-500 mt-1">
          {helperText}
        </p>
      )}
      
      {/* Error message */}
      {error && (
        <p className="text-xs text-red-600 mt-1 flex items-center">
          <svg className="w-3 h-3 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

export default AuthInput;