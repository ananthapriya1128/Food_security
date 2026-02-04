
const PlaceholderPage = ({ title }: { title: string }) => {
  return (
    <div className="flex items-center justify-center h-[calc(100vh-200px)]">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-800 mb-4">{title}</h1>
        <p className="text-gray-500">This module is currently under development.</p>
        <div className="mt-8 animate-pulse bg-gray-200 h-64 w-96 mx-auto rounded-xl"></div>
      </div>
    </div>
  );
};

export default PlaceholderPage;
