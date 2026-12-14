// Kimyo.uz - Chemical Formula Calculator

const ATOMIC_MASSES = {
  H:1.008, He:4.003, Li:6.941, Be:9.012, B:10.811, C:12.011, N:14.007, O:15.999,
  F:18.998, Ne:20.180, Na:22.990, Mg:24.305, Al:26.982, Si:28.086, P:30.974, S:32.065,
  Cl:35.453, Ar:39.948, K:39.098, Ca:40.078, Sc:44.956, Ti:47.867, V:50.942, Cr:51.996,
  Mn:54.938, Fe:55.845, Co:58.933, Ni:58.693, Cu:63.546, Zn:65.380, Ga:69.723, Ge:72.640,
  As:74.922, Se:78.960, Br:79.904, Kr:83.798, Rb:85.468, Sr:87.620, Y:88.906, Zr:91.224,
  Nb:92.906, Mo:95.960, Tc:98, Ru:101.07, Rh:102.91, Pd:106.42, Ag:107.87, Cd:112.41,
  In:114.82, Sn:118.71, Sb:121.76, Te:127.60, I:126.90, Xe:131.29, Cs:132.91, Ba:137.33,
  La:138.91, Ce:140.12, Pr:140.91, Nd:144.24, Pm:145, Sm:150.36, Eu:151.96, Gd:157.25,
  Tb:158.93, Dy:162.50, Ho:164.93, Er:167.26, Tm:168.93, Yb:173.05, Lu:174.97, Hf:178.49,
  Ta:180.95, W:183.84, Re:186.21, Os:190.23, Ir:192.22, Pt:195.08, Au:196.97, Hg:200.59,
  Tl:204.38, Pb:207.20, Bi:208.98, Po:209, At:210, Rn:222, Fr:223, Ra:226, Ac:227,
  Th:232.04, Pa:231.04, U:238.03
};

const NA = 6.02214076e23; // Avogadro's number

class FormulaCalculator {
  constructor() {
    this.currentTab = 'molar';
  }

  parseFormula(formula) {
    // Simple parser for formulas like H2O, NaCl, Ca(OH)2, C6H12O6
    const elements = {};
    const regex = /([A-Z][a-z]?)(\d*)|(\()|(\))(\d*)/g;
    let match;
    const stack = [{}];
    
    while ((match = regex.exec(formula)) !== null) {
      if (match[1]) {
        // Element
        const el = match[1];
        const count = match[2] ? parseInt(match[2]) : 1;
        if (!ATOMIC_MASSES[el]) {
          throw new Error(`Noma'lum element: ${el}`);
        }
        stack[stack.length - 1][el] = (stack[stack.length - 1][el] || 0) + count;
      } else if (match[3]) {
        // Open parenthesis
        stack.push({});
      } else if (match[4]) {
        // Close parenthesis
        const group = stack.pop();
        const multiplier = match[5] ? parseInt(match[5]) : 1;
        for (const [el, count] of Object.entries(group)) {
          stack[stack.length - 1][el] = (stack[stack.length - 1][el] || 0) + count * multiplier;
        }
      }
    }
    
    if (stack.length !== 1) throw new Error('Noto‘g‘ri formula strukturasi');
    return stack[0];
  }

  calculateMolarMass(formula) {
    const elements = this.parseFormula(formula);
    let mass = 0;
    const steps = [];
    
    for (const [el, count] of Object.entries(elements)) {
      const atomicMass = ATOMIC_MASSES[el];
      const contribution = atomicMass * count;
      mass += contribution;
      steps.push(`${el}: ${atomicMass} × ${count} = ${contribution.toFixed(3)} g/mol`);
    }
    
    return {
      mass: Math.round(mass * 1000) / 1000,
      elements,
      steps
    };
  }

  calculateAmount(mass, molarMass) {
    // n = m / M
    return mass / molarMass;
  }

  calculateMass(amount, molarMass) {
    // m = n × M
    return amount * molarMass;
  }

  calculateMolecules(amount) {
    // N = n × NA
    return amount * NA;
  }

  calculateConcentration(amount, volume) {
    // C = n / V (mol/L)
    return amount / volume;
  }

  init() {
    // Tab switching
    document.querySelectorAll('.calc-tab').forEach(tab => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.calc-tab').forEach(t => t.classList.remove('active'));
        document.querySelectorAll('.calc-panel').forEach(p => p.classList.remove('active'));
        tab.classList.add('active');
        document.getElementById(tab.dataset.panel)?.classList.add('active');
      });
    });

    // Molar mass calculator
    document.getElementById('calcMolarBtn')?.addEventListener('click', () => {
      const formula = document.getElementById('molarFormula').value.trim();
      const resultDiv = document.getElementById('molarResult');
      
      if (!formula) {
        resultDiv.innerHTML = '<p class="text-muted">Formulani kiriting</p>';
        return;
      }

      try {
        const result = this.calculateMolarMass(formula);
        resultDiv.innerHTML = `
          <div class="calc-result-card">
            <div class="result-value">${result.mass} <span>g/mol</span></div>
            <div class="result-formula">M(${formula}) = ${result.mass} g/mol</div>
            <div class="result-steps">
              <h4>Hisoblash bosqichlari:</h4>
              <ul>${result.steps.map(s => `<li>${s}</li>`).join('')}</ul>
              <p><strong>Jami:</strong> ${result.steps.map(s => s.split('=')[1].trim().replace(' g/mol','')).join(' + ')} = <strong>${result.mass} g/mol</strong></p>
            </div>
          </div>
        `;
      } catch (err) {
        resultDiv.innerHTML = `<p class="error-msg">${err.message}</p>`;
      }
    });

    // Amount calculator (n = m/M)
    document.getElementById('calcAmountBtn')?.addEventListener('click', () => {
      const formula = document.getElementById('amountFormula').value.trim();
      const mass = parseFloat(document.getElementById('amountMass').value);
      const resultDiv = document.getElementById('amountResult');

      if (!formula || isNaN(mass)) {
        resultDiv.innerHTML = '<p class="text-muted">Ma\'lumotlarni to\'ldiring</p>';
        return;
      }

      try {
        const { mass: M } = this.calculateMolarMass(formula);
        const n = this.calculateAmount(mass, M);
        resultDiv.innerHTML = `
          <div class="calc-result-card">
            <div class="result-value">${n.toFixed(4)} <span>mol</span></div>
            <div class="result-steps">
              <h4>Formula: n = m / M</h4>
              <p>M(${formula}) = ${M} g/mol</p>
              <p>n = ${mass} / ${M} = <strong>${n.toFixed(4)} mol</strong></p>
            </div>
          </div>
        `;
      } catch (err) {
        resultDiv.innerHTML = `<p class="error-msg">${err.message}</p>`;
      }
    });

    // Mass calculator (m = n×M)
    document.getElementById('calcMassBtn')?.addEventListener('click', () => {
      const formula = document.getElementById('massFormula').value.trim();
      const amount = parseFloat(document.getElementById('massAmount').value);
      const resultDiv = document.getElementById('massResult');

      if (!formula || isNaN(amount)) {
        resultDiv.innerHTML = '<p class="text-muted">Ma\'lumotlarni to\'ldiring</p>';
        return;
      }

      try {
        const { mass: M } = this.calculateMolarMass(formula);
        const m = this.calculateMass(amount, M);
        resultDiv.innerHTML = `
          <div class="calc-result-card">
            <div class="result-value">${m.toFixed(3)} <span>g</span></div>
            <div class="result-steps">
              <h4>Formula: m = n × M</h4>
              <p>M(${formula}) = ${M} g/mol</p>
              <p>m = ${amount} × ${M} = <strong>${m.toFixed(3)} g</strong></p>
            </div>
          </div>
        `;
      } catch (err) {
        resultDiv.innerHTML = `<p class="error-msg">${err.message}</p>`;
      }
    });

    // Molecules calculator
    document.getElementById('calcMoleculesBtn')?.addEventListener('click', () => {
      const amount = parseFloat(document.getElementById('molAmount').value);
      const resultDiv = document.getElementById('moleculesResult');

      if (isNaN(amount)) {
        resultDiv.innerHTML = '<p class="text-muted">Miqdorni kiriting</p>';
        return;
      }

      const N = this.calculateMolecules(amount);
      resultDiv.innerHTML = `
        <div class="calc-result-card">
          <div class="result-value">${N.toExponential(4)} <span>molekula</span></div>
          <div class="result-steps">
            <h4>Formula: N = n × N<sub>A</sub></h4>
            <p>N<sub>A</sub> = 6.022 × 10²³ mol⁻¹</p>
            <p>N = ${amount} × 6.022×10²³ = <strong>${N.toExponential(4)}</strong></p>
          </div>
        </div>
      `;
    });

    // Concentration
    document.getElementById('calcConcBtn')?.addEventListener('click', () => {
      const amount = parseFloat(document.getElementById('concAmount').value);
      const volume = parseFloat(document.getElementById('concVolume').value);
      const resultDiv = document.getElementById('concResult');

      if (isNaN(amount) || isNaN(volume) || volume === 0) {
        resultDiv.innerHTML = '<p class="text-muted">Ma\'lumotlarni to\'ldiring</p>';
        return;
      }

      const C = this.calculateConcentration(amount, volume);
      resultDiv.innerHTML = `
        <div class="calc-result-card">
          <div class="result-value">${C.toFixed(4)} <span>mol/L</span></div>
          <div class="result-steps">
            <h4>Formula: C = n / V</h4>
            <p>C = ${amount} / ${volume} = <strong>${C.toFixed(4)} mol/L</strong></p>
          </div>
        </div>
      `;
    });
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('calculatorApp')) {
    window.calculator = new FormulaCalculator();
    window.calculator.init();
  }
});
