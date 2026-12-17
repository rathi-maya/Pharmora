function ErrorMessage({ message = "Something went wrong." }) {
  return (
    <div className="flex items-center justify-center py-8">
      <p className="text-sm text-(--danger)">
        {message}
      </p>
    </div>
  );
}

export default ErrorMessage;