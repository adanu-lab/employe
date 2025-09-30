type Props = {
  title: string;
  value: string;
  color: string;
};

export function Card({ title, value, color }: Props) {
  return (
    <div className="bg-white p-4 rounded shadow flex flex-col">
      <span className="text-gray-500">{title}</span>
      <span className={`text-2xl font-bold ${color} text-white rounded px-2 mt-2`}>
        {value}
      </span>
    </div>
  );
}
