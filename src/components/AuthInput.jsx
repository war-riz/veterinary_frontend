function AuthInput({ label, type, value, onChange }) {
  return (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        className="w-full px-4 py-2 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-green-500"
      />
    </div>
  );
}

export default AuthInput;
