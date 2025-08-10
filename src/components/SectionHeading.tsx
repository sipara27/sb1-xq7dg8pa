import React from 'react';

type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  centered?: boolean;
  className?: string;
  textColor?: string;
};

const SectionHeading: React.FC<SectionHeadingProps> = ({
  title,
  subtitle,
  centered = false,
  className = '',
  textColor = 'text-gray-800'
}) => {
  return (
    <div className={`mb-8 md:mb-12 ${centered ? 'text-center' : ''} ${className} px-4`}>
      <h2 className={`text-2xl md:text-3xl lg:text-4xl font-bold mb-4 ${textColor}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg max-w-3xl mx-auto ${textColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeading;