---
permalink: /
title: "Research Profile"
excerpt: "Research profile of Zhuo Sun"
author_profile: true
redirect_from:
  - /about/
  - /about.html
---
<style media="not all">
/* Legacy homepage styles are kept here for reference; the active visual system
   lives in /assets/css/home-geek.css. */
@media (min-width: 1024px) {
    #main {
        max-width: 1400px;
    }

    #main .page {
        width: calc(100% - 250px);
        padding-left: 0;
        padding-right: 0;
    }
}

.lab-hero {
    margin: 0 0 1.6rem;
    padding: 1.35rem 1.45rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-left: 0.28rem solid #2563eb;
    border-radius: 0.45rem;
    box-shadow: 0 0.3rem 1.1rem rgba(15, 23, 42, 0.06);
}

.lab-hero h2 {
    margin: 0 0 0.5rem;
    color: #1e3a8a;
    font-size: 1.08rem;
    line-height: 1.25;
}

.lab-hero p {
    margin: 0.55rem 0;
    color: #334155;
    font-size: 0.92rem;
    line-height: 1.6;
}

.research-focus {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 0.75rem;
    margin: 1rem 0;
}

.focus-card {
    padding: 0.75rem 0.85rem;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 0.4rem;
}

.focus-card strong {
    display: block;
    margin-bottom: 0.2rem;
    color: #1e3a8a;
    font-size: 0.82rem;
}

.focus-card span {
    color: #475569;
    font-size: 0.78rem;
    line-height: 1.45;
}

.profile-notes {
    margin: 0.8rem 0 1rem;
    padding-left: 1.1rem;
    color: #334155;
    font-size: 0.86rem;
    line-height: 1.55;
}

.contact-strip {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.8rem;
    margin-top: 1rem;
    padding-top: 0.9rem;
    border-top: 1px solid #e2e8f0;
}

.contact-strip span {
    color: #475569;
    font-size: 0.82rem;
}

.contact-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 2.1rem;
    padding: 0.35rem 0.8rem;
    color: #ffffff;
    background: #2563eb;
    border-radius: 0.35rem;
    font-size: 0.82rem;
    font-weight: 700;
    text-decoration: none;
    white-space: nowrap;
}

.contact-button:hover {
    color: #ffffff;
    background: #1d4ed8;
}

.publication-note {
    display: block;
    margin: -0.15rem 0 0.9rem;
    color: #64748b;
    font-size: 0.78rem;
}

.publication-teaser {
    margin: 1.1rem 0 0.65rem;
    color: #1d4ed8;
    font-size: 0.9rem;
    font-weight: 700;
}

.news-section {
    margin: 1.35rem 0 1.7rem;
}

.news-section h2 {
    margin-bottom: 0.55rem;
}

.news-list {
    height: 7.2rem;
    margin: 0;
    padding: 0.9rem 1rem 0.9rem 1.25rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 0.45rem;
    box-shadow: 0 0.16rem 0.7rem rgba(15, 23, 42, 0.05);
    overflow-y: auto;
}

.news-list li {
    margin: 0.35rem 0;
    color: #334155;
    font-size: 0.9rem;
    line-height: 1.55;
}

.news-date {
    color: #1e3a8a;
    font-weight: 800;
}

.paper-entry {
    display: grid;
    grid-template-columns: 6rem minmax(0, 1fr);
    align-items: stretch;
    gap: 0.85rem;
    margin: 0.9rem 0;
}

.conf-badge {
    min-height: 3.5rem;
    padding: 0.45rem 0.5rem;
    background: #eff6ff;
    color: #0f172a;
    border: 1px solid #bfdbfe;
    border-radius: 0.4rem;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-weight: 700;
    font-size: 0.68rem;
    line-height: 1.15;
    text-align: center;
    box-shadow: 0 0.12rem 0.35rem rgba(15, 23, 42, 0.06);
}

.conf-name {
    color: #1e3a8a;
    font-weight: 800;
}

.conf-badge.venue-preprint {
    background: #fff1f2;
    border-color: #fecdd3;
}

.conf-badge.venue-preprint .conf-name {
    color: #9f1239;
}

.conf-badge.venue-workshop {
    background: #f0f9ff;
    border-color: #bae6fd;
}

.conf-badge.venue-workshop .conf-name {
    color: #0369a1;
}

.conf-badge.venue-journal {
    background: #f0fdf4;
    border-color: #bbf7d0;
}

.conf-badge.venue-journal .conf-name {
    color: #166534;
}

.conf-badge .year {
    font-size: 0.6rem;
    color: #64748b;
    margin-top: 0.05rem;
}

.paper-info {
    min-width: 0;
    padding: 0.65rem 0.85rem;
    background: #ffffff;
    border: 1px solid #e5e7eb;
    border-left: 0.2rem solid #2563eb;
    border-radius: 0.4rem;
    box-shadow: 0 0.08rem 0.35rem rgba(15, 23, 42, 0.05);
    font-size: 0.8rem;
    line-height: 1.5;
}

.paper-info strong {
    font-weight: 600;
    font-size: 0.82rem;
    color: #1f2937;
}

.paper-authors {
    color: #475569;
}

.author-me {
    color: #0f172a;
    font-weight: 800;
    text-decoration: underline;
    text-decoration-thickness: 0.08em;
    text-underline-offset: 0.18em;
}

.paper-link {
    color: #1d4ed8;
    text-decoration: none;
    border-bottom: 1px solid rgba(29, 78, 216, 0.25);
    transition: all 0.2s ease;
    font-style: italic;
    font-weight: 600;
}

.paper-link:hover {
    color: #0f172a;
    border-bottom-color: #0f172a;
    background-color: rgba(37, 99, 235, 0.08);
}

.paper-link::after {
    content: " ↗";
    font-size: 0.75em;
    margin-left: 2px;
    opacity: 0.6;
}

.paper-link[href=""] {
    color: #0f172a;
    border-bottom: 0;
    pointer-events: none;
}

.paper-link[href=""]::after {
    content: "";
}

.pdf-link {
    display: inline-flex;
    align-items: center;
    margin: 0.15rem 0.18rem 0 0;
    color: #64748b;
    background: transparent;
    border: 0;
    border-bottom: 1px solid rgba(100, 116, 139, 0.32);
    border-radius: 0;
    font-size: 0.74rem;
    font-weight: 700;
    text-decoration: none;
}

.pdf-link::before {
    content: "[";
    margin-right: 0.05rem;
    color: #94a3b8;
}

.pdf-link::after {
    content: "]";
    margin-left: 0.05rem;
    color: #94a3b8;
}

.pdf-link:hover {
    color: #475569;
    border-bottom-color: rgba(71, 85, 105, 0.55);
}

.pdf-link[href=""] {
    color: #64748b;
    border-bottom-color: rgba(100, 116, 139, 0.28);
    pointer-events: none;
    cursor: default;
}

.award-link {
    display: inline-flex;
    align-items: center;
    margin: 0.15rem 0.18rem 0 0;
    color: #b91c1c;
    background: transparent;
    border: 0;
    border-bottom: 1px solid rgba(185, 28, 28, 0.35);
    border-radius: 0;
    font-size: 0.74rem;
    font-weight: 800;
    text-decoration: none;
    pointer-events: none;
    cursor: default;
}

.award-link::before {
    content: "[";
    margin-right: 0.05rem;
    color: #ef4444;
}

.award-link::after {
    content: "]";
    margin-left: 0.05rem;
    color: #ef4444;
}

@media (max-width: 640px) {
    .lab-hero {
        padding: 1rem;
    }

    .research-focus {
        grid-template-columns: 1fr;
    }

    .contact-strip {
        align-items: flex-start;
        flex-direction: column;
    }

    .paper-entry {
        grid-template-columns: 1fr;
        gap: 0.45rem;
    }

    .conf-badge {
        align-items: flex-start;
        min-height: 0;
        width: fit-content;
        padding: 0.35rem 0.65rem;
    }

}
</style>

<section class="profile-hero" aria-labelledby="profile-title">
    <div class="profile-hero__copy">
        <p class="profile-eyebrow">Machine Learning · Probabilistic AI</p>
        <h1 id="profile-title">Zhuo Sun</h1>
        <p class="profile-role">Tenure-track Assistant Professor<br><span>School of Statistics and Data Science, SUFE</span></p>
        <p class="profile-intro">I develop efficient, reliable, and scalable learning algorithms, with a focus on reinforcement learning, foundation models, probabilistic machine learning, and efficient inference.</p>
        <nav class="profile-links" aria-label="Profile links">
            <a href="https://scholar.google.com/citations?hl=zh-CN&amp;user=l-latzQAAAAJ&amp;view_op=list_works" target="_blank" rel="noopener">Google Scholar</a>
            <a href="mailto:zhuosunreid@outlook.com">Email</a>
            <a href="#publications--preprints">Publications</a>
        </nav>
    </div>
    <figure class="profile-portrait">
        <img src="/images/profile.png" alt="Portrait of Zhuo Sun">
    </figure>
</section>

<section class="profile-highlights" aria-label="Academic highlights">
    <div>
        <span class="highlight-label">Visiting Researcher</span>
        <strong>Imperial College London</strong>
    </div>
    <div>
        <span class="highlight-label">Academic Service</span>
        <strong>Area Chair / PC</strong>
        <span>ICML · ICLR · NeurIPS · AISTATS · UAI</span>
    </div>
    <div>
        <span class="highlight-label">Recognition</span>
        <strong>Best Paper · Oral · Spotlight</strong>
    </div>
</section>

<section class="about-section" id="about">
    <h2>About</h2>
    <p>I previously led post-training and quantization at a Huawei research lab. I received my Ph.D. from University College London and my M.Sc. from the University of Oxford.</p>
    <div class="research-interests" aria-label="Research interests">
        <span>Reinforcement Learning</span>
        <span>Foundation Models</span>
        <span>Probabilistic ML</span>
        <span>Efficient Inference</span>
    </div>
</section>


<section class="news-section" id="news">
    <h2>News</h2>
    <ul class="news-list">
        <li><span class="news-date">Dec 2026</span> — 2 papers are accepted to ICLR 2027!</li>
        <li><span class="news-date">Dec 2026</span> — <a href="https://mp.weixin.qq.com/s/ou3iAJi5yE9VCv2QyAvlXw">Call for papers on AI safety</a>. I’m honored to work with Xiaochun Cao and Zhouchen Lin to organize this special issue.</li>
        <li><span class="news-date">Oct 2026</span> — Selected as Top Area Chair at NeurIPS 2026!</li>
        <li><span class="news-date">Sep 2026</span> — 3 papers are accepted to NeurIPS 2026!</li>
        <li><span class="news-date">Jun 2026</span> — <em>Interdomain Attention: Beyond Token-Level Key-Value Memory</em> is released on arXiv and selected as a Spotlight Paper at the ICML 2026 Workshop on Foundations of Deep Generative Models.</li>
        <li><span class="news-date">Apr 2026</span> — 1 paper is accepted to ICML 2026!</li>
        <li><span class="news-date">Feb 2026</span> — <em>Information Shapes Koopman Representation</em> is selected as an Oral Paper at ICLR 2026!</li>
        <li><span class="news-date">Jan 2026</span> — 3 papers are accepted to ICLR 2026!</li>
    </ul>
</section>



## Publications & Preprints
<small class="publication-note"><sup>*</sup> equal contribution; <sup>✉</sup> or <sup>†</sup> corresponding author</small>
<p class="publication-teaser">Stay tuned, more RL for LLMs and Agentic RL works are on the way.</p>

<div class="paper-entry">
    <div class="conf-badge venue-preprint">
        <div class="conf-name">arxiv</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Yuan, W.; Wang, H.; Yang, Y.; Tang, X.; <strong class="author-me">Sun, Z.<sup>*</sup><sup>✉</sup></strong>; Cheng, X.</span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2612.05579" target="_blank">Agentic Hill Climbing: Test-time Policy Optimization for Robot Learning</a></em>
        arxiv.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2612.05579" target="_blank">arXiv</a>
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge venue-preprint">
        <div class="conf-name">arxiv</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Yuan, C.; Wang, H.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong>; Cheng, X.</span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2610.08960" target="_blank">Direct Temporal Representation for Offline Visual Control</a></em>
        arxiv.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2610.08960" target="_blank">arXiv</a>
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge venue-preprint">
        <div class="conf-name">arxiv</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Zhao, Y.; Cheng, X.; Liu, H.; He, B.; Zhang, X.; Zhu, H. B. H.; Chen, W.; Zeng, L.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2610.11226" target="_blank">When Lower Reconstruction Loss Hurts: Distributionally Robust Refinement for Low-Bit LLM Quantization</a></em>
        arxiv.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2610.11226" target="_blank">arXiv</a>
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge venue-preprint">
        <div class="conf-name">arxiv</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors"><strong class="author-me">Sun, Z.</strong>; Li, E.; Zhao, Y.; Cheng, X.; Yuan, W.; Li, K.; Liu, C.; Liu, H.; Zhu, H. B. H.; Zeng, L.</span> (2026+).
        <em><a class="paper-link" href="https://arxiv.org/abs/2608.09745" target="_blank">SR-OPSD: Self-Referenced On-Policy Self-Distillation</a></em>
        arxiv.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2608.09745" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge venue-preprint">
        <div class="conf-name">arxiv</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Zhao, Y.<sup>*</sup>; Cheng, X.<sup>*</sup>; Liu, H.<sup>*</sup>; He, B.; Zhang, Xin.; Zhu, H.; Chen, W.; Zeng, L.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2605.05693" target="_blank">Saliency-Aware Regularized Quantization Calibration for Large Language Models</a></em>
        arxiv.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2605.05693" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICLR</div>
        <div class="year">2027</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Cheng, X.<sup>*</sup>; Yuan, W.<sup>*</sup>; Mu, Z.; Zhang, Y.; Yang, Y.; Wang, H.; Liu, C.<sup>✉</sup>; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2027).
        <em><a class="paper-link" href="https://arxiv.org/abs/2605.26282" target="_blank">Scaling World-Model Reinforcement Learning Through Diffusion Policy Optimization</a></em>
        In International Conference on Learning Representations (ICLR 2027).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2605.26282" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICLR</div>
        <div class="year">2027</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">N. Kiyohara<sup>*</sup>; H. B. H. Zhu<sup>*</sup>; R. E. Hassanin<sup>*</sup>; <strong class="author-me">Z. Sun<sup>†</sup></strong>; W. Chen; S. Bhatt; Y. Li.</span> (2027).
        <em><a class="paper-link" href="https://arxiv.org/abs/2605.24330" target="_blank">Interdomain Attention: Beyond Token-Level Key-Value Memory</a></em>
        In International Conference on Learning Representations (ICLR 2027).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2605.24330" target="_blank">arXiv</a>
            <a class="award-link" href="" target="_blank">ICML 2026 Workshop on Foundations of Deep Generative Models, Spotlight Paper</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">NeurIPS</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Cheng, X<sup>*</sup>; Wang, H.<sup>*</sup>; Yuan, W.; Wang, Z.; Chen, Z.; Zeng, L.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2604.17919" target="_blank">Fisher Decorator: Refining Flow Policy via A Local Transport Map</a></em>
        In The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS), 2026.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2604.17919" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>


<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">NeurIPS</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Yang, Y.; Cheng, X.; He, Y.; Li, K.; Yuan W.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://arxiv.org/abs/2602.02045" target="_blank">Outlier-Robust Diffusion Posterior Sampling for Bayesian Inverse Problems</a></em>
        In The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS), 2026.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/pdf/2602.02045" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>


<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">NeurIPS</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Guo, S.<sup>*</sup>; Cheng, X.<sup>*</sup>; <strong class="author-me">Sun, Z.<sup>*</sup><sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="" target="_blank">Random-Projection Tree Stein Variational Gradient Descent</a></em>
        In The Fortieth Annual Conference on Neural Information Processing Systems (NeurIPS), 2026.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>






<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICML</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Cheng, X.<sup>*</sup>; Yuan, W.<sup>*</sup>; Li, B.; Xu, Y.; Yang, Y.; Liang, H.; Peng, B.; Loftin, R.; <strong class="author-me">Sun, Z.</strong>; Hu, Y.</span> (2026).
        <em><a class="paper-link" href="https://icml.cc/virtual/2026/poster/61858" target="_blank">How Does the Lagrangian Guide Safe Reinforcement Learning through Diffusion Models?</a></em>
        In Proceedings of the 43rd International Conference on Machine Learning (ICML 2026).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://www.arxiv.org/pdf/2602.02924" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>

<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICLR</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Li, K.; Yang, Y.; Chen, X.; He, Y.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://openreview.net/forum?id=Ahdsg2nkNH" target="_blank">Multilevel Control Functional.</a></em>
        In International Conference on Learning Representations (ICLR 2026).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/abs/2305.12996" target="_blank">arXiv</a>
            <a class="award-link" href="" target="_blank">With Score 8,8,8 (Rank 2nd over 19000 submissions)</a>
        </span>
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICLR</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Cheng, X.; Yuan, W.; Yang, Y.; Zhang, Y.; Cheng, S.; He, Y.; <strong class="author-me">Sun, Z.<sup>✉</sup></strong></span> (2026).
        <em><a class="paper-link" href="https://openreview.net/forum?id=Szh0ELyQxL" target="_blank">Information Shapes Koopman Representation.</a></em>
        In International Conference on Learning Representations (ICLR 2026).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/abs/2510.13025" target="_blank">arXiv</a>
            <a class="award-link" href="" target="_blank">Selected for Oral Presentation (top 1.18%)</a>
        </span>
    </div>
</div>




<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICLR</div>
        <div class="year">2026</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Cheng, X.; Yang, Y.; Jiang, W.; Yuan, C.; <strong class="author-me">Sun, Z.</strong>; Hu, Y.</span> (2026).
        <em><a class="paper-link" href="https://openreview.net/forum?id=SZzpGvBRv5" target="_blank">From Embedding to Control: Representations for Stochastic Multi-Object Systems.</a></em>
        In International Conference on Learning Representations (ICLR 2026).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/abs/2510.26344" target="_blank">arXiv</a>
            <!-- [<a href="https://github.com/username/project" target="_blank">Code</a> -->
        </span>
    </div>
</div>




<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">UAI</div>
        <div class="year">2023</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors"><strong class="author-me">Sun, Z.</strong>; Oates, C. J; Briol, F-X.</span> (2023).
        <em><a class="paper-link" href="https://proceedings.mlr.press/v216/sun23a.html" target="_blank">Meta-learning Control Variates: Variance Reduction with Limited Data.</a></em>
        In Proceedings of the 39th Conference on Uncertainty in Artificial Intelligence (UAI 2023).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <!-- <a class="pdf-link" href="https://arxiv.org/abs/2303.04756" target="_blank">arXiv</a> -->
            <a class="award-link" href="" target="_blank">Selected for Oral Presentation (top 3%)</a>
        </span>
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge venue-workshop">
        <div class="conf-name">ICML'W</div>
        <div class="year">2023</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Li, K.<sup>*</sup>; <strong class="author-me">Sun, Z.<sup>*</sup><sup>✉</sup></strong></span> (2023).
        <em><a class="paper-link" href="https://openreview.net/forum?id=8buHq9xP6F" target="_blank">Multilevel Control Functional (Short Version).</a></em>
        In ICML 2023 SPIGM.
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">ICML</div>
        <div class="year">2023</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors"><strong class="author-me">Sun, Z.</strong>; Barp, A.; Briol, F.-X.</span> (2023).
        <em><a class="paper-link" href="https://proceedings.mlr.press/v202/sun23a.html" target="_blank">Vector-valued Control Variates.</a></em>
        In Proceedings of the 40th International Conference on Machine Learning (ICML 2023).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="award-link" href="" target="_blank">ASA SBSS Best Student Paper (2022)</a>
            <!-- [<a href="" target="_blank">Code</a> -->
        </span>
    </div>
</div>




<div class="paper-entry">
    <div class="conf-badge">
        <div class="conf-name">AISTATS</div>
        <div class="year">2021</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors"><strong class="author-me">Sun, Z.</strong>; Wu, J.; Li, X.; Yang, W.; Xue, J-H.</span> (2021).
        <em><a class="paper-link" href="https://proceedings.mlr.press/v130/sun21a.html" target="_blank">Amortized Bayesian Prototype Meta-learning: A new probabilistic meta-learning approach to few-shot image classification.</a></em>
        In Proceedings of the 24th International Conference on Artificial Intelligence and Statistics(AISTATS 2023).
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
        </span>
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge venue-journal">
        <div class="conf-name">Neurocomputing</div>
        <div class="year">2021</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Li, X.<sup>*</sup>; <strong class="author-me">Sun, Z.<sup>*</sup></strong>; Xue, J-H. ; Ma, Z.</span> (2021).
        <em><a class="paper-link" href="https://doi.org/10.1016/j.neucom.2020.05.114" target="_blank">A Concise Review of Recent Few-shot Meta-learning Methods.</a></em>
        Neurocomputing.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/abs/2005.10953" target="_blank">arXiv</a>
        </span>
    </div>
</div>



<div class="paper-entry">
    <div class="conf-badge venue-journal">
        <div class="conf-name">IEEE TIP</div>
        <div class="year">2020</div>
    </div>
    <div class="paper-info">
        <span class="paper-authors">Li, X.<sup>*</sup>; Wu, J.<sup>*</sup>; <strong class="author-me">Sun, Z.<sup>*</sup></strong>; Ma, Z. ; Cao, J.; Xue, J-H.</span> (2020).
        <em><a class="paper-link" href="https://doi.org/10.1109/TIP.2020.3043128" target="_blank">Bi-Similarity Network for Fine-grained Few-shot Image Classification.</a></em>
        IEEE Transactions on Image Processing.
        <span style="margin-left: 8px; font-size: 0.75rem; color: #666;">
            <a class="pdf-link" href="https://arxiv.org/abs/2011.14311" target="_blank">arXiv</a>
        </span>
    </div>
</div>

















<a href="https://clustrmaps.com/site/1bg2c" title="Visit tracker"><img src="//clustrmaps.com/map_v2.png?cl=080808&w=a&t=n&d=C4byDrEvOWlkQBPck4uhnEYVbsB_VEy0fAJC1qmic1s&co=ffffff&ct=808080" /></a>
