function Loading({ message = "Loading..." }) {
  return (
    <div className="flex items-center justify-center py-8">
      <p className="text-sm text-(--text-secondary)">
        {message}
      </p>
    </div>
  );
}

export default Loading;