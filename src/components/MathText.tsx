import React from 'react';

interface MVarProps {
  base: string;
  sub?: React.ReactNode;
  sup?: React.ReactNode;
  arg?: string;
}

export const MVar: React.FC<MVarProps> = ({ base, sub, sup, arg }) => (
  <span className="inline-baseline whitespace-nowrap">
    <span className="math-var">{base}</span>
    {sub !== undefined && <sub className="font-sans not-italic text-[0.76em]">{sub}</sub>}
    {sup !== undefined && <sup className="font-sans not-italic text-[0.76em]">{sup}</sup>}
    {arg !== undefined && <span>({arg})</span>}
  </span>
);

export const MFrac: React.FC<{ num: React.ReactNode; den: React.ReactNode }> = ({ num, den }) => (
  <span className="math-frac">
    <span className="math-frac-num">{num}</span>
    <span className="math-frac-den">{den}</span>
  </span>
);

const TOKEN_REGEX =
  /(d[PIACD]\/dt|P\/K_p|r_p|k_inn|k_adap|u_reg|k_kill,A|K_half,P|K_half,C|K_half,A|I_basal|C_basal|I_max|A_max|P_max|C_max|D_max|C_thresh|r_repair|R_eff|R_reg\(t\)|R_reg|K_p|T_H|T_C|α_I|α_C|β_C|η_reg|d_I|d_A|d_C|ω_P|ω_C|P\(t\)|I\(t\)|A\(t\)|C\(t\)|D\(t\)|P\(0\)|I\(0\)|A\(0\)|C\(0\)|D\(0\)|P\(168h\)|λ\(0\)|λ\(t\)|P\*|h⁻¹|h\^-1|10¹¹|10¹²|10\^12|H₂O₂|O₂⁻|cm²|m²)/g;

function renderToken(token: string, key: number): React.ReactNode {
  switch (token) {
    case 'dP/dt':
    case 'dI/dt':
    case 'dA/dt':
    case 'dC/dt':
    case 'dD/dt': {
      const stateChar = token[1];
      return (
        <MFrac
          key={key}
          num={
            <>
              d<span className="math-var">{stateChar}</span>
            </>
          }
          den={
            <>
              d<span className="math-var">t</span>
            </>
          }
        />
      );
    }
    case 'P/K_p':
      return (
        <MFrac
          key={key}
          num={<span className="math-var">P</span>}
          den={<MVar base="K" sub="p" />}
        />
      );
    case 'r_p':
      return <MVar key={key} base="r" sub="p" />;
    case 'k_inn':
      return <MVar key={key} base="k" sub="inn" />;
    case 'k_adap':
      return <MVar key={key} base="k" sub="adap" />;
    case 'u_reg':
      return <MVar key={key} base="u" sub="reg" />;
    case 'k_kill,A':
      return <MVar key={key} base="k" sub="kill,A" />;
    case 'K_half,P':
      return <MVar key={key} base="K" sub="half,P" />;
    case 'K_half,C':
      return <MVar key={key} base="K" sub="half,C" />;
    case 'K_half,A':
      return <MVar key={key} base="K" sub="half,A" />;
    case 'I_basal':
      return <MVar key={key} base="I" sub="basal" />;
    case 'C_basal':
      return <MVar key={key} base="C" sub="basal" />;
    case 'I_max':
      return <MVar key={key} base="I" sub="max" />;
    case 'A_max':
      return <MVar key={key} base="A" sub="max" />;
    case 'P_max':
      return <MVar key={key} base="P" sub="max" />;
    case 'C_max':
      return <MVar key={key} base="C" sub="max" />;
    case 'D_max':
      return <MVar key={key} base="D" sub="max" />;
    case 'C_thresh':
      return <MVar key={key} base="C" sub="thresh" />;
    case 'r_repair':
      return <MVar key={key} base="r" sub="repair" />;
    case 'R_eff':
      return <MVar key={key} base="R" sub="eff" />;
    case 'R_reg(t)':
      return (
        <span key={key} className="whitespace-nowrap">
          <MVar base="R" sub="reg" />(<span className="math-var">t</span>)
        </span>
      );
    case 'R_reg':
      return <MVar key={key} base="R" sub="reg" />;
    case 'K_p':
      return <MVar key={key} base="K" sub="p" />;
    case 'T_H':
      return (
        <span key={key} className="whitespace-nowrap font-semibold">
          T<sub>H</sub>
        </span>
      );
    case 'T_C':
      return (
        <span key={key} className="whitespace-nowrap font-semibold">
          T<sub>C</sub>
        </span>
      );
    case 'α_I':
      return <MVar key={key} base="α" sub="I" />;
    case 'α_C':
      return <MVar key={key} base="α" sub="C" />;
    case 'β_C':
      return <MVar key={key} base="β" sub="C" />;
    case 'η_reg':
      return <MVar key={key} base="η" sub="reg" />;
    case 'd_I':
      return <MVar key={key} base="d" sub="I" />;
    case 'd_A':
      return <MVar key={key} base="d" sub="A" />;
    case 'd_C':
      return <MVar key={key} base="d" sub="C" />;
    case 'ω_P':
      return <MVar key={key} base="ω" sub="P" />;
    case 'ω_C':
      return <MVar key={key} base="ω" sub="C" />;
    case 'P(t)':
    case 'I(t)':
    case 'A(t)':
    case 'C(t)':
    case 'D(t)': {
      const v = token[0];
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">{v}</span>(<span className="math-var">t</span>)
        </span>
      );
    }
    case 'P(0)':
    case 'I(0)':
    case 'A(0)':
    case 'C(0)':
    case 'D(0)': {
      const v = token[0];
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">{v}</span>(0)
        </span>
      );
    }
    case 'P(168h)':
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">P</span>(168 h)
        </span>
      );
    case 'λ(0)':
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">λ</span>(0)
        </span>
      );
    case 'λ(t)':
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">λ</span>(<span className="math-var">t</span>)
        </span>
      );
    case 'P*':
      return (
        <span key={key} className="whitespace-nowrap">
          <span className="math-var">P</span>
          <sup>*</sup>
        </span>
      );
    case 'h⁻¹':
    case 'h^-1':
      return (
        <span key={key} className="whitespace-nowrap">
          h<sup>&minus;1</sup>
        </span>
      );
    case '10¹¹':
      return (
        <span key={key} className="whitespace-nowrap">
          10<sup>11</sup>
        </span>
      );
    case '10¹²':
    case '10^12':
      return (
        <span key={key} className="whitespace-nowrap">
          10<sup>12</sup>
        </span>
      );
    case 'H₂O₂':
      return (
        <span key={key} className="whitespace-nowrap">
          H<sub>2</sub>O<sub>2</sub>
        </span>
      );
    case 'O₂⁻':
      return (
        <span key={key} className="whitespace-nowrap">
          O<sub>2</sub>
          <sup>&minus;</sup>
        </span>
      );
    case 'cm²':
      return (
        <span key={key} className="whitespace-nowrap">
          cm<sup>2</sup>
        </span>
      );
    case 'm²':
      return (
        <span key={key} className="whitespace-nowrap">
          m<sup>2</sup>
        </span>
      );
    default:
      return token;
  }
}

export const MathText: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const parts = text.split(TOKEN_REGEX);
  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (idx % 2 === 1) {
          return renderToken(part, idx);
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </span>
  );
};
