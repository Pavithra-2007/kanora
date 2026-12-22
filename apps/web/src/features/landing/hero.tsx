import styles from './hero.module.css';
import Link from 'next/link';

function GardenIllustration() {
  return (
    <div className={styles.illustration} aria-hidden="true">
      <svg className={styles.garden} viewBox="0 0 620 540" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="342" cy="222" r="176" fill="#F3E3E1" />
        <circle cx="342" cy="222" r="134" stroke="#D9B7B1" strokeOpacity=".65" />
        <path d="M116 355C177 316 223 306 286 318C357 331 406 309 483 261C527 234 558 225 588 223V456H116V355Z" fill="#A5B6A4" />
        <path d="M118 377C198 344 237 342 297 355C365 370 421 347 491 307C532 284 561 274 588 272V456H118V377Z" fill="#557667" />
        <path d="M116 406C186 386 238 380 303 394C378 410 431 390 499 358C535 341 565 332 588 332V456H116V406Z" fill="#294E43" />
        <path d="M116 438C212 425 262 421 328 430C391 439 454 428 519 406C543 398 565 394 588 394V456H116V438Z" fill="#1D3B33" />
        <path d="M122 430C203 417 264 414 329 424C391 433 454 422 518 401" stroke="#D6C69E" strokeOpacity=".75" />
        <path d="M147 456C213 445 276 444 335 451C400 459 461 448 526 430" stroke="#D6C69E" strokeOpacity=".55" />
        <path d="M283 454C300 423 315 396 333 369C349 345 366 323 386 304" stroke="#E6DCC5" strokeWidth="2" strokeLinecap="round" />
        <path d="M380 304C411 305 433 317 449 338" stroke="#E6DCC5" strokeOpacity=".75" />
        <path d="M177 367C185 336 186 307 178 278" stroke="#344F43" strokeWidth="5" strokeLinecap="round" />
        <path d="M179 315C153 300 139 284 133 264M180 300C202 284 215 265 221 243M178 338C153 330 136 318 125 300" stroke="#344F43" strokeWidth="3" strokeLinecap="round" />
        <g fill="#D58E9A">
          <circle cx="133" cy="259" r="8" /><circle cx="125" cy="252" r="5" /><circle cx="141" cy="250" r="5" />
          <circle cx="220" cy="238" r="8" /><circle cx="212" cy="231" r="5" /><circle cx="228" cy="229" r="5" />
          <circle cx="124" cy="295" r="7" /><circle cx="117" cy="289" r="4" /><circle cx="131" cy="287" r="4" />
        </g>
        <g stroke="#C5A66F" strokeOpacity=".65">
          <path d="M64 454C175 439 242 439 319 450C413 463 494 451 565 429" />
          <path d="M54 477C161 462 249 463 326 475C414 489 500 479 574 456" />
          <path d="M74 500C186 488 260 491 337 501C424 513 494 508 557 490" />
        </g>
        <path d="M458 180C464 161 480 149 499 145M458 180C441 163 438 146 444 131M458 180C478 179 494 188 503 203" stroke="#765A50" strokeWidth="2" strokeLinecap="round" />
        <g fill="#FFF9F5" stroke="#D58E9A" strokeWidth="1.5">
          <circle cx="443" cy="127" r="7" /><circle cx="437" cy="122" r="4" /><circle cx="450" cy="121" r="4" />
          <circle cx="500" cy="141" r="7" /><circle cx="494" cy="136" r="4" /><circle cx="507" cy="135" r="4" />
          <circle cx="505" cy="207" r="7" /><circle cx="499" cy="202" r="4" /><circle cx="512" cy="201" r="4" />
        </g>
        <path d="M319 201L342 155L365 201H319Z" fill="#FFF9F5" fillOpacity=".82" />
        <path d="M342 155V201" stroke="#D9B7B1" strokeWidth="1.5" />
      </svg>
      <div className={styles.wordNote}>
        <span className={styles.noteLabel}>A small beginning</span>
        <span className={styles.noteKana}>花</span>
        <span className={styles.noteReading}>hana <i>·</i> flower</span>
      </div>
      <span className={styles.artIndex}>01 <i /> LANGUAGE IN CONTEXT</span>
    </div>
  );
}

export function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={styles.inner}>
        <div className={styles.copy}>
          <p className={styles.eyebrow}><span /> A calmer way to learn Japanese</p>
          <h1>Make room for <em>Japanese.</em></h1>
          <p className={styles.intro}>Build a thoughtful foundation with clear lessons, steady practice, and the culture that gives each word its place.</p>
          <div className={styles.actions}>
            <Link className={styles.primaryAction} href="/register">Start learning <span aria-hidden="true">↗</span></Link>
            <a className={styles.signupAction} href="#learning-path">Explore learning path</a>
          </div>
          <div className={styles.exploreLinks}><a className={styles.secondaryAction} href="#approach">Why KANORA</a><span className={styles.exploreNote}>Lessons, practice, and culture in one calm place</span></div>
          <p className={styles.caption}><span aria-hidden="true">あ</span> A beginner-friendly place to start, one small step at a time.</p>
        </div>
        <GardenIllustration />
      </div>
      <div className={styles.bottomRule} aria-hidden="true"><span>START WITH CURIOSITY</span><i /><span>GROW AT YOUR OWN PACE</span></div>
    </section>
  );
}
