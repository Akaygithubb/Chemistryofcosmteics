const App = {
  data: {
    unit1: window.unit1Data || { theory: [], mcqs: [] },
    unit2: window.unit2Data || { theory: [], mcqs: [] },
    unit3: window.unit3Data || { theory: [], mcqs: [] },
    revision: window.revisionData || { notes: [] }
  },
  state: {
    currentSection: 'unit1-theory',
    answers: {} // format: 'unit1_q1': 'A'
  },
  
  init() {
    this.cacheDOM();
    this.bindEvents();
    this.render();
  },
  
  cacheDOM() {
    this.navTabs = document.querySelectorAll('.nav-tab');
    this.mainContent = document.getElementById('mainContent');
    this.progressFill = document.getElementById('progressFill');
    this.progressText = document.getElementById('progressText');
  },
  
  bindEvents() {
    this.navTabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        this.navTabs.forEach(t => {
          t.classList.remove('active', 'unit2-active', 'unit3-active');
        });
        e.target.classList.add('active');
        if(e.target.dataset.section.includes('unit2')) e.target.classList.add('unit2-active');
        if(e.target.dataset.section.includes('unit3')) e.target.classList.add('unit3-active');
        
        this.state.currentSection = e.target.dataset.section;
        this.render();
        window.scrollTo(0, 0);
      });
    });
  },
  
  render() {
    let html = '';
    const [unit, type] = this.state.currentSection.split('-');
    
    if (this.state.currentSection === 'revision') {
      html = this.renderRevision();
    } else if (type === 'theory') {
      html = this.renderTheory(unit);
    } else if (type === 'mcq') {
      html = this.renderMCQs(unit);
    }
    
    this.mainContent.innerHTML = html;
    this.attachDynamicEvents();
    this.updateProgress();
  },
  
  renderTheory(unit) {
    const data = this.data[unit].theory;
    if (!data || data.length === 0) return `<div class="section active"><p>Loading theory...</p></div>`;
    
    let html = `<div class="section active" id="${unit}-theory">`;
    html += `<div class="unit-header ${unit}">
               <h2>${unit.toUpperCase()}: Theory</h2>
               <p>Comprehensive, beginner-friendly concepts and examples</p>
             </div>`;
             
    data.forEach((block, idx) => {
      html += `
        <div class="theory-block">
          <button class="theory-toggle" data-target="content-${unit}-${idx}">
            ${block.title}
            <span class="toggle-icon">▼</span>
          </button>
          <div class="theory-content" id="content-${unit}-${idx}">
            ${block.content}
          </div>
        </div>
      `;
    });
    html += `</div>`;
    return html;
  },
  
  renderMCQs(unit) {
    const mcqs = this.data[unit].mcqs;
    if (!mcqs || mcqs.length === 0) return `<div class="section active"><p>Loading MCQs...</p></div>`;
    
    let html = `<div class="section active" id="${unit}-mcq">`;
    html += `<div class="unit-header ${unit}">
               <h2>${unit.toUpperCase()}: MCQs</h2>
               <p>Practice Objective and Case-Based Questions</p>
             </div>`;
             
    let hasObjective = false;
    let hasCaseBased = false;

    mcqs.forEach((q, idx) => {
      if (q.type === 'objective' && !hasObjective) {
        html += `<h3 class="mcq-section-title">Objective Questions</h3>`;
        hasObjective = true;
      }
      if (q.type === 'case' && !hasCaseBased) {
         html += `<h3 class="mcq-section-title">Case-Based Questions</h3>`;
         hasCaseBased = true;
      }
      
      const qId = `${unit}_q${idx}`;
      const userAns = this.state.answers[qId];
      
      html += `
        <div class="mcq-card" id="card-${qId}">
          <div class="mcq-num">Question ${idx + 1}</div>
          ${q.caseText ? `<div class="mcq-case">${q.caseText}</div>` : ''}
          <div class="mcq-question">${q.question}</div>
          <div class="mcq-options">
      `;
      
      const options = ['A', 'B', 'C', 'D'];
      options.forEach(opt => {
        const optText = q.options[opt];
        if(!optText) return;
        
        let classes = 'mcq-option';
        if (userAns) {
          if (opt === q.correct) classes += ' correct';
          else if (opt === userAns) classes += ' incorrect';
        }
        
        html += `
          <div class="${classes}" data-qid="${qId}" data-opt="${opt}">
            <span class="mcq-option-label">${opt}.</span>
            <span>${optText}</span>
          </div>
        `;
      });
      
      html += `</div>`;
      
      if (userAns) {
        html += `
          <div class="mcq-explanation show">
            <strong>Explanation:</strong> ${q.explanation}
          </div>
        `;
      }
      
      html += `</div>`;
    });
    html += `</div>`;
    return html;
  },

  renderRevision() {
    const data = this.data.revision;
    if(!data || data.length === 0) return `<div class="section active"><p>Loading Revision Notes...</p></div>`;

    let html = `<div class="section active" id="revision">`;
    html += `<div class="unit-header unit1"><h2>Quick Revision Notes</h2><p>Last-minute prep materials</p></div>`;
    
    data.notes.forEach(note => {
        html += `
          <div class="revision-section">
            <h3>${note.title}</h3>
            <ul>
               ${note.points.map(p => `<li>${p}</li>`).join('')}
            </ul>
            <div class="keywords-cloud">
               ${note.keywords.map((k, i) => `<span class="keyword-tag ${i%2==0?'cyan':'green'}">${k}</span>`).join('')}
            </div>
          </div>
        `;
    });

    html += `</div>`;
    return html;
  },
  
  attachDynamicEvents() {
    // Theory toggles
    document.querySelectorAll('.theory-toggle').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const targetId = btn.getAttribute('data-target');
        const content = document.getElementById(targetId);
        btn.classList.toggle('open');
        content.classList.toggle('open');
      });
    });
    
    // MCQ selection
    document.querySelectorAll('.mcq-option').forEach(opt => {
      opt.addEventListener('click', (e) => {
        const qid = opt.getAttribute('data-qid');
        const ans = opt.getAttribute('data-opt');
        
        // Prevent changing answer once selected
        if (this.state.answers[qid]) return;
        
        this.state.answers[qid] = ans;
        this.render(); // Re-render to show correct/incorrect state and explanation
      });
    });
  },
  
  updateProgress() {
    const totalQs = 180;
    const answeredQs = Object.keys(this.state.answers).length;
    const pct = Math.round((answeredQs / totalQs) * 100);
    
    if(this.progressFill) this.progressFill.style.width = `${pct}%`;
    if(this.progressText) this.progressText.innerText = `${answeredQs} / ${totalQs} answered`;
  }
};

window.addEventListener('DOMContentLoaded', () => {
  App.init();
});
