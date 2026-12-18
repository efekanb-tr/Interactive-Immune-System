import React, { useState, useEffect } from 'react';
import { ImmuneCenter } from '../data/immuneData';
import { MathText } from './MathText';

interface OrganDetailSchematicProps {
  center: ImmuneCenter;
}

export const OrganDetailSchematic: React.FC<OrganDetailSchematicProps> = ({ center }) => {
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [center.id, center.photoPath]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-xs border border-slate-100 flex flex-col justify-between">
      <div className="w-full h-80 md:h-96 bg-white rounded-xl flex items-center justify-center overflow-hidden">
        {!imageFailed ? (
          <img
            src={center.photoPath}
            alt={`${center.nameEn} anatomical detail`}
            onError={() => setImageFailed(true)}
            className="w-full h-full object-contain bg-white"
          />
        ) : (
          <div className="text-center p-6 text-xs text-slate-500">
            <div className="font-semibold text-[#09318D] mb-1">{center.nameEn}</div>
            <div>Anatomical Reference Illustration ({center.photoPath})</div>
          </div>
        )}
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 flex-wrap gap-2">
        <div>
          <strong className="text-[#0F172A]">Quantitative Throughput:</strong>{' '}
          <MathText text={center.quantitativeThroughput} />
        </div>
        <span className="font-mono text-[#09318D] font-semibold">{center.classification}</span>
      </div>
    </div>
  );
};
