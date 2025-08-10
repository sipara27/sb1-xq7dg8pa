import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';

type FeatureCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  className?: string;
};

const FeatureCard: React.FC<FeatureCardProps> = ({ 
  title, 
  description, 
  icon: Icon,
  className = '',
}) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-4 md:p-6 transition-all duration-300 hover:shadow-xl ${className}`}>
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-green-100 mb-4">
        <Icon className="h-6 w-6 text-green-600" />
      </div>
      <h3 className="text-lg md:text-xl font-semibold mb-2 text-gray-800">{title}</h3>
      <p className="text-sm md:text-base text-gray-600">{description}</p>
    </div>
  );
};

export default FeatureCard;