export default function Home() {
  return (
    <>
      <header className="site-header">
        <div className="container nav">
          <a className="brand" href="#top" aria-label="绒绒星球首页">
            <span className="brand-mark">🐾</span>
            <span>绒绒星球</span>
          </a>
          <nav className="nav-links" aria-label="页面导航">
            <a href="#services">洗护项目</a>
            <a href="#about">门店特色</a>
            <a href="#process">护理流程</a>
            <a href="#reviews">顾客评价</a>
            <a href="#booking">立即预约</a>
          </nav>
          <a className="button button-primary" href="#booking">
            预约到店
          </a>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow">细致洗护 · 温柔陪伴 · 看得见的蓬松感</span>
              <h1>让毛孩子洗个香香澡，也拥有一整天的好心情。</h1>
              <p>
                绒绒星球是一家专注宠物洗护与轻美容的精品小店。我们用分肤质洗护、低刺激香波和安抚式护理流程，
                给狗狗猫猫一个干净、舒服、没有压力的洗护体验。
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#services">
                  查看服务
                </a>
                <a className="button button-secondary" href="#about">
                  了解门店
                </a>
              </div>
              <div className="hero-stats">
                <div className="stat">
                  <strong>3000+</strong>
                  <span>累计服务宠物</span>
                </div>
                <div className="stat">
                  <strong>4.9 / 5</strong>
                  <span>用户口碑评分</span>
                </div>
                <div className="stat">
                  <strong>1 对 1</strong>
                  <span>全程专人护理</span>
                </div>
              </div>
            </div>

            <div className="hero-card">
              <div className="hero-visual" aria-label="宠物洗护插画">
                <div className="bubble b1" />
                <div className="bubble b2" />
                <div className="bubble b3" />
                <div className="pet-blob">
                  <div className="pet-face">
                    <div className="pet-ear left" />
                    <div className="pet-ear right" />
                    <div className="pet-eye left" />
                    <div className="pet-eye right" />
                    <div className="pet-nose" />
                    <div className="pet-cheek left" />
                    <div className="pet-cheek right" />
                  </div>
                </div>
              </div>
              <div className="hero-badges">
                <div className="badge">
                  <strong>敏感肌也安心</strong>
                  <span>根据宠物毛发状态选择温和洗护产品，减少刺激和打结。</span>
                </div>
                <div className="badge">
                  <strong>洗完即拍照</strong>
                  <span>护理结束后附送清爽萌照，记录每次香香时刻。</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>热门洗护项目</h2>
                <p>
                  从基础清洁到轻美容护理，我们把每个步骤做细，让宠物舒服，也让主人放心。
                </p>
              </div>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <div className="service-icon">🫧</div>
                <h3>基础洗护</h3>
                <p>
                  包含梳毛、洗澡、吹干、基础耳部与爪部清洁，适合日常保持毛发清爽柔顺。
                </p>
                <div className="price">
                  ¥88 <small>起 / 小型犬猫</small>
                </div>
              </article>
              <article className="service-card">
                <div className="service-icon">✂️</div>
                <h3>精致造型修剪</h3>
                <p>
                  结合体型与毛量做局部修整和面部打理，保留可爱轮廓，出门更有精神。
                </p>
                <div className="price">
                  ¥168 <small>起 / 含基础洗护</small>
                </div>
              </article>
              <article className="service-card">
                <div className="service-icon">🌿</div>
                <h3>舒缓护理 SPA</h3>
                <p>
                  适合换季和敏感肌宠物，加入草本泡沫护理与深层梳理，缓解干燥与毛躁。
                </p>
                <div className="price">
                  ¥138 <small>起 / 约 60 分钟</small>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section id="about">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>像宠物会喜欢的那种小店</h2>
                <p>
                  我们不追求流水线速度，更在意情绪安抚、护理细节和每次接触的温柔感。
                </p>
              </div>
            </div>
            <div className="story-grid">
              <div className="story-card">
                <h3>门店坚持</h3>
                <p>
                  全店采用预约制，减少排队与嘈杂环境带来的紧张感。护理台、烘干区和休息区分开设置，让第一次来店的毛孩子也能慢慢熟悉空间。
                </p>
                <p>
                  对于胆小、老年或幼龄宠物，我们会主动调整节奏，先熟悉气味、轻声安抚，再进入洗护步骤，不急、不催、不硬来。
                </p>
              </div>
              <div className="story-visual" aria-label="门店护理亮点">
                <div className="mini-card top">
                  <strong>透明护理</strong>
                  <span className="meta">洗护前沟通毛况，洗护后反馈皮肤、耳朵和打结情况。</span>
                </div>
                <div className="mini-card bottom">
                  <strong>洁净环境</strong>
                  <span className="meta">工具分区消毒，一宠一巾，减少交叉接触风险。</span>
                </div>
                <div className="paw-track">🐾 🐾 🐾</div>
              </div>
            </div>
          </div>
        </section>

        <section id="process">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>四步完成安心洗护</h2>
                <p>
                  护理过程尽量简单清楚，让主人知道宠物在店里的每一步都发生了什么。
                </p>
              </div>
            </div>
            <div className="steps-grid">
              <article className="step">
                <div className="step-number">01</div>
                <h3>到店评估</h3>
                <p>先看毛发、皮肤、打结和情绪状态，再确认适合的洗护方案。</p>
              </article>
              <article className="step">
                <div className="step-number">02</div>
                <h3>温和清洁</h3>
                <p>使用分毛质香波进行清洗，注意眼周、爪缝和耳缘等细节位置。</p>
              </article>
              <article className="step">
                <div className="step-number">03</div>
                <h3>吹整护理</h3>
                <p>低噪吹干，边吹边梳，减少拉扯感，让毛发蓬松并保持顺滑。</p>
              </article>
              <article className="step">
                <div className="step-number">04</div>
                <h3>交付反馈</h3>
                <p>整理造型后向主人反馈护理情况，并给出居家梳毛和清洁建议。</p>
              </article>
            </div>
          </div>
        </section>

        <section id="reviews">
          <div className="container">
            <div className="section-head">
              <div>
                <h2>顾客怎么说</h2>
                <p>
                  很多回头客最喜欢的，不只是洗得干净，而是宠物愿意再次开心进店。
                </p>
              </div>
            </div>
            <div className="reviews-grid">
              <article className="review-card">
                <div className="review-top">
                  <div className="reviewer">
                    <div className="avatar">L</div>
                    <div>
                      <strong>李女士 · 比熊犬主人</strong>
                      <div className="meta">每月定期洗护</div>
                    </div>
                  </div>
                  <div className="stars">★★★★★</div>
                </div>
                <p>
                  以前我家狗狗很怕吹风，这里美容师会慢慢安抚，洗完毛特别松软，回家还是香香的。
                </p>
              </article>
              <article className="review-card">
                <div className="review-top">
                  <div className="reviewer">
                    <div className="avatar">C</div>
                    <div>
                      <strong>陈先生 · 英短猫主人</strong>
                      <div className="meta">猫咪舒缓清洁</div>
                    </div>
                  </div>
                  <div className="stars">★★★★★</div>
                </div>
                <p>
                  猫咪脾气比较大，店里处理得很稳，动作轻，洗护结束还会告诉我耳朵和掉毛情况，特别放心。
                </p>
              </article>
              <article className="review-card">
                <div className="review-top">
                  <div className="reviewer">
                    <div className="avatar">W</div>
                    <div>
                      <strong>王小姐 · 柯基主人</strong>
                      <div className="meta">基础洗护 + 修爪</div>
                    </div>
                  </div>
                  <div className="stars">★★★★★</div>
                </div>
                <p>
                  预约制体验很好，不会挤在一起等。每次洗完都像一团松软的小面包，拍照也超可爱。
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="booking" id="booking">
          <div className="container">
            <div className="booking-panel">
              <div>
                <h2>今天就给它约一次舒服洗护</h2>
                <p>
                  营业时间 09:00 - 18:00，支持微信预约、电话咨询和首次到店护理建议。首次新客可享基础洗护 9 折。
                </p>
                <div className="booking-list">
                  <span className="chip">地址：春风路 88 号 1F</span>
                  <span className="chip">电话：400-888-2026</span>
                  <span className="chip">微信：RongRongPlanet</span>
                </div>
              </div>
              <a className="button button-primary" href="tel:4008882026">
                立即致电预约
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="container">
          <div className="footer-card">
            <div className="footer-grid">
              <div>
                <h3>绒绒星球宠物洗护店</h3>
                <p>
                  把洗护做得干净，也把陪伴做得柔软。适合日常清洁、换季护理和轻美容造型。
                </p>
              </div>
              <div>
                <h3>服务时间</h3>
                <p className="meta">
                  周一至周日
                  <br />
                  09:00 - 18:00
                  <br />
                  节假日正常营业
                </p>
              </div>
              <div>
                <h3>到店提醒</h3>
                <p className="meta">
                  建议提前预约
                  <br />
                  首次到店请说明年龄与性格
                  <br />
                  可自带零食安抚
                </p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
