export default function Input({ label, type = "text", name, value, onChange }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="font-medium text-sm">{label}</label>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        className="border px-3 py-2 rounded-md focus:outline-blue-500"
      />
    </div>
  );
}
