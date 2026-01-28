function SectionTitle({ title, subtitle, center = true }) {
  return (
    <div className={`${center ? "text-center" : "text-left"} mb-12`}>
      <h2 className="text-3xl font-bold text-gray-800 mb-3">
        {title}
      </h2>

      {subtitle && (
        <p className="text-gray-600 max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}

      <div
        className={`mt-4 h-1 w-20 bg-green-600 rounded ${
          center ? "mx-auto" : ""
        }`}
      ></div>
    </div>
  );
}

export default SectionTitle;
