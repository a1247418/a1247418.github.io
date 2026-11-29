const NotFound = () => (
  <div className="min-h-screen flex items-center justify-center bg-warmPaper font-mono">
    <div className="text-center">
      <h1 className="text-4xl font-bold text-warmBrown mb-4">404</h1>
      <p className="text-xl text-warmBrown-800 mb-4">Page not found</p>
      <a href="/" className="text-warmBrown hover:text-warmBrown-900">
        Return to Home
      </a>
    </div>
  </div>
);

export default NotFound;
