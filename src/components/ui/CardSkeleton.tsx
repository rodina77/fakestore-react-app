const CardSkeleton = () => {
  return (
    <div className="bg-gray-500 border border-gray-700 rounded-lg shadow-md animate-pulse">
    
      <div className="h-48 bg-gray-700 rounded-t-lg" />

 
      <div className="p-5 space-y-4">
        <div className="h-5 bg-gray-700 rounded w-3/4" />
        <div className="h-4 bg-gray-700 rounded w-full" />
        <div className="h-4 bg-gray-700 rounded w-5/6" />
        <div className="h-10 bg-gray-700 rounded w-32 mt-4" />
      </div>
    </div>
  )
}

export default CardSkeleton
