// Drawn visuals for projects without photographs. Values shown are the ones
// documented in each project's repository or report.

function Frame({ label, children, caption }) {
  return (
    <svg className="diagram" viewBox="0 0 640 420" role="img" aria-label={label}>
      <rect className="diagram__ground" width="640" height="420" />
      {Array.from({ length: 15 }, (_, i) => (
        <line key={`v${i}`} className="diagram__grid" x1={40 + i * 40} y1="0" x2={40 + i * 40} y2="420" />
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <line key={`h${i}`} className="diagram__grid" x1="0" y1={30 + i * 40} x2="640" y2={30 + i * 40} />
      ))}
      {children}
      <text className="diagram__caption" x="24" y="398">
        {caption}
      </text>
    </svg>
  );
}

const Box = ({ x, y, w = 150, h = 64, title, sub, accent }) => (
  <g>
    <rect className={accent ? 'diagram__box diagram__box--accent' : 'diagram__box'} x={x} y={y} width={w} height={h} />
    <text className="diagram__label" x={x + 14} y={y + 29}>{title}</text>
    <text className="diagram__sub" x={x + 14} y={y + 48}>{sub}</text>
  </g>
);

function Rag() {
  return (
    <Frame
      label="Pipeline diagram: documents are chunked, embedded and indexed; a question retrieves passages that a local model answers with citations."
      caption="INGEST → RETRIEVE → ANSWER WITH CITATIONS"
    >
      <path className="diagram__wire" d="M194 92h46M390 92h46M511 124v66M436 222H390M240 222h-46M119 254v50h121" />
      <Box x={44} y={60} title="Documents" sub="pdf · txt · md" />
      <Box x={240} y={60} title="Chunk" sub="sliding window" />
      <Box x={436} y={60} title="Embed" sub="normalised" />
      <Box x={436} y={190} title="FAISS" sub="cosine search" accent />
      <Box x={240} y={190} title="Top passages" sub="numbered [1] [2]" />
      <Box x={44} y={190} title="Question" sub="same embedding" />
      <Box x={240} y={290} w={346} title="Local model (Ollama)" sub="answer + cited sources" accent />
    </Frame>
  );
}

function Spam() {
  // Test accuracy (%) from Comparison/All_optimizers.csv.
  const rows = [
    ['Bi-LSTM · Nadam', 98.16, true],
    ['GRU · Nadam', 98.16, true],
    ['LSTM · Nadam', 98.07],
    ['Bi-LSTM · RMSprop', 97.58],
    ['Bi-LSTM · Adam', 97.1],
    ['GRU · RMSprop', 97.1],
    ['LSTM · Adam', 96.71],
    ['LSTM · RMSprop', 95.46],
    ['GRU · Adam', 95.36],
  ];
  const scale = (value) => ((value - 90) / 10) * 330;

  return (
    <Frame
      label="Bar chart of test accuracy for nine model and optimiser pairs, ranging from 95.36 to 98.16 percent."
      caption="TEST ACCURACY, % · AXIS STARTS AT 90"
    >
      {rows.map(([name, value, best], i) => (
        <g key={name} transform={`translate(0 ${34 + i * 37})`}>
          <text className="diagram__sub" x="24" y="15">{name}</text>
          <rect className={best ? 'diagram__bar diagram__bar--accent' : 'diagram__bar'} x="200" y="2" width={scale(value)} height="18" />
          <text className="diagram__label" x={210 + scale(value)} y="16">{value.toFixed(2)}</text>
        </g>
      ))}
    </Frame>
  );
}

function Pca() {
  // PC1 and PC2 are stated in the report; the rest follow its scree plot.
  const bars = [25.9, 18.4, 17.1, 15.2, 11.9, 11.4];

  return (
    <Frame
      label="Scree plot of six principal components. The first explains 25.9 percent of variance and the second 18.4 percent."
      caption="EXPLAINED VARIANCE BY PRINCIPAL COMPONENT"
    >
      <path className="diagram__axis" d="M60 40v300h540" />
      {bars.map((value, i) => (
        <g key={i}>
          <rect className={i < 2 ? 'diagram__bar diagram__bar--accent' : 'diagram__bar'} x={90 + i * 84} y={340 - value * 10} width="52" height={value * 10} />
          <text className="diagram__sub" x={103 + i * 84} y="362">PC{i + 1}</text>
          {i < 2 && (
            <text className="diagram__label" x={94 + i * 84} y={328 - value * 10}>{value}%</text>
          )}
        </g>
      ))}
    </Frame>
  );
}

function Robot() {
  return (
    <Frame
      label="Robot schematic: eight infrared sensors read a line, feeding a PID calculation with proportional 1.88, integral 0.21 and derivative 0.39."
      caption="8 × IR REFLECTANCE · PID · BLUETOOTH SERIAL"
    >
      <path className="diagram__track" d="M-10 340C130 340 150 130 320 130s170 160 340 90" />
      <rect className="diagram__box" x="225" y="150" width="190" height="150" />
      <rect className="diagram__bar" x="203" y="205" width="22" height="70" />
      <rect className="diagram__bar" x="415" y="205" width="22" height="70" />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} className={i === 3 || i === 4 ? 'diagram__dot diagram__dot--accent' : 'diagram__dot'} cx={243 + i * 22} cy="132" r="6" />
      ))}
      <path className="diagram__wire" d="M320 150v-10" />
      <text className="diagram__label" x="262" y="195">Arduino</text>
      <text className="diagram__sub" x="262" y="222">Kp = 1.88</text>
      <text className="diagram__sub" x="262" y="242">Ki = 0.21</text>
      <text className="diagram__sub" x="262" y="262">Kd = 0.39</text>
      <text className="diagram__sub" x="24" y="46">error = 3500 − line position</text>
    </Frame>
  );
}

function Power() {
  return (
    <Frame
      label="Schematic of a footstep pressing a plate onto a piezoelectric transducer that outputs electricity."
      caption="KINETIC → MECHANICAL STRESS → ELECTRICAL"
    >
      <path className="diagram__wire" d="M200 60v90m-16-18 16 18 16-18" />
      <text className="diagram__label" x="224" y="92">footstep</text>
      <rect className="diagram__box" x="80" y="164" width="240" height="26" />
      <path className="diagram__wire" d="m110 190 18 14-36 14 36 14-36 14 18 14M290 190l18 14-36 14 36 14-36 14 18 14" />
      <rect className="diagram__box diagram__box--accent" x="150" y="238" width="100" height="22" />
      <path className="diagram__wire" d="M200 190v48" />
      <rect className="diagram__box" x="60" y="260" width="280" height="30" />
      <path className="diagram__wire" d="M250 249h140l12-28 22 56 22-56 22 56 12-28h60" />
      <text className="diagram__label" x="148" y="320">piezo transducer</text>
      <text className="diagram__sub" x="440" y="320">electrical output</text>
    </Frame>
  );
}

const diagrams = { rag: Rag, spam: Spam, pca: Pca, robot: Robot, power: Power };

export default function Diagram({ id }) {
  const Component = diagrams[id];
  return Component ? <Component /> : null;
}

export const diagramIds = Object.keys(diagrams);
