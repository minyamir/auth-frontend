export default function Button({ text, onClick }) {
  return (
    <button
      onClick={onClick}
      className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md mt-2"
    >
      {text}
    </button>
  );
}
