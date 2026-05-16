const SectionHeading = ({ title, watermarkText = null, largeWatermark = false }) => {
  return (
    <div className="section-heading-wrapper">
      <h2 className="section-title">{title}</h2>
      
      {/* Small watermark on top right */}
      {!largeWatermark && watermarkText && (
        <span className="section-watermark">{watermarkText}</span>
      )}

      {/* Large watermark behind the text, e.g., for Director's Message */}
      {largeWatermark && watermarkText && (
        <span className="large-watermark">{watermarkText}</span>
      )}
    </div>
  );
};

export default SectionHeading;
