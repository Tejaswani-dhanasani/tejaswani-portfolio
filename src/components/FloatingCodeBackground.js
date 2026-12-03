
import "./FloatingCodeBackground.css";
import geneticsImage from "../assets/genetics-coding-background.png";


const codingElements = [
  { text: "</>", type: "symbol" },
  { text: "React.js", type: "tag" },
  { text: "{ }", type: "symbol" },
  { text: "Python", type: "tag" },
  { text: "JavaScript", type: "tag" },
  { text: "<div>", type: "symbol" },
  { text: "CSS3", type: "tag" },
  { text: "01", type: "symbol" },
  { text: "MongoDB", type: "tag" },
  { text: "HTML5", type: "tag" },
  { text: "=>", type: "symbol" },
  { text: "Node.js", type: "tag" },
  { text: "const", type: "symbol" },
  { text: "Express.js", type: "tag" },
  { text: "API", type: "tag" },
  { text: "npm", type: "tag" },
];

const geneticsElements = [
  { text: "A  ·  T", type: "base" },
  { text: "G  ·  C", type: "base" },
  { text: "DNA", type: "dna" },
  { text: "⌬", type: "molecule" },
  { text: "✣", type: "molecule" },
  { text: "X", type: "chromosome" },
  { text: "A  ·  G", type: "base" },
  { text: "T  ·  C", type: "base" },
];


function FloatingCodeBackground() {
  return (
    <div className="floating-code-background" aria-hidden="true">

      {/* Multiple floating DNA illustrations */}
      <img src={geneticsImage} alt="" className="dna-float dna-one" />
      <img src={geneticsImage} alt="" className="dna-float dna-two" />
      <img src={geneticsImage} alt="" className="dna-float dna-three" />
      <img src={geneticsImage} alt="" className="dna-float dna-four" />

      {codingElements.map((element, index) => (
        <span
          key={`code-${index}`}
          className={`floating-code-element ${element.type} code-item-${index + 1}`}
        >
          {element.text}
        </span>
      ))}
    </div>
  );
}

export default FloatingCodeBackground;
