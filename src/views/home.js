import React from "react";

import { Helmet } from "react-helmet";

import Card from "../components/card";
import "./home.css";

const Home = (props) => {
  return (
    <div className="home-container10">
      <Helmet>
        <title>Up Start Template</title>
        <meta property="og:title" content="Up Start Template" />
        <link
          rel="canonical"
          href="https://up-start-template-t44j0s.teleporthq.site/"
        />
        <meta
          property="og:url"
          content="https://up-start-template-t44j0s.teleporthq.site/"
        />
      </Helmet>
      <div className="home-thq-navbar-elm navbar-container">
        <div className="max-width">
          <header
            data-thq="thq-navbar"
            className="home-thq-navbar-interactive-elm"
          >
            <div className="home-thq-logo-elm1">
              <img alt="image" src="/group%202.svg" className="home-image1" />
              <span className="brandName">
                <span className="home-text101">UP -</span>
                <span> START</span>
              </span>
            </div>
            <div
              data-thq="thq-navbar-nav"
              className="home-thq-desktop-menu-elm"
            >
              <div className="home-thq-links-elm1">
                <span className="home-thq-text-elm navbarLink">
                  How it works
                </span>
                <span className="home-text103 navbarLink">Features</span>
                <span className="home-text104 navbarLink">Blog</span>
                <span className="home-text105 navbarLink">Pricing</span>
                <button className="button-secondary button">Log in</button>
                <button className="button button-primary">Get started</button>
              </div>
            </div>
            <div
              data-thq="thq-burger-menu"
              className="home-thq-burger-menu-elm"
            >
              <svg viewBox="0 0 1024 1024" className="home-icon10">
                <path d="M128 554.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 298.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667zM128 810.667h768c23.552 0 42.667-19.115 42.667-42.667s-19.115-42.667-42.667-42.667h-768c-23.552 0-42.667 19.115-42.667 42.667s19.115 42.667 42.667 42.667z"></path>
              </svg>
            </div>
            <div
              data-thq="thq-mobile-menu"
              className="home-thq-mobile-menu-elm"
            >
              <div className="home-thq-nav-elm">
                <div className="home-thq-top-elm">
                  <div className="home-thq-logo-elm2">
                    <img
                      alt="image"
                      src="/group%202.svg"
                      className="home-image2"
                    />
                    <span className="brandName">
                      <span className="home-text107">UP -</span>
                      <span> START</span>
                    </span>
                  </div>
                  <div
                    data-thq="thq-close-menu"
                    className="home-thq-close-menu-elm"
                  >
                    <svg viewBox="0 0 1024 1024" className="home-icon12">
                      <path d="M810 274l-238 238 238 238-60 60-238-238-238 238-60-60 238-238-238-238 60-60 238 238 238-238z"></path>
                    </svg>
                  </div>
                </div>
                <nav className="home-thq-links-elm2">
                  <span className="home-text109 navbarLink">About</span>
                  <span className="home-text110 navbarLink">Features</span>
                  <span className="home-text111 navbarLink">Pricing</span>
                  <span className="home-text112 navbarLink">Team</span>
                  <span className="home-text113 navbarLink">Blog</span>
                </nav>
                <div className="home-thq-buttons-elm">
                  <button className="button-secondary button">Log in</button>
                  <button className="button button-primary">Get started</button>
                </div>
              </div>
              <div>
                <svg
                  viewBox="0 0 950.8571428571428 1024"
                  className="home-icon14"
                >
                  <path d="M925.714 233.143c-25.143 36.571-56.571 69.143-92.571 95.429 0.571 8 0.571 16 0.571 24 0 244-185.714 525.143-525.143 525.143-104.571 0-201.714-30.286-283.429-82.857 14.857 1.714 29.143 2.286 44.571 2.286 86.286 0 165.714-29.143 229.143-78.857-81.143-1.714-149.143-54.857-172.571-128 11.429 1.714 22.857 2.857 34.857 2.857 16.571 0 33.143-2.286 48.571-6.286-84.571-17.143-148-91.429-148-181.143v-2.286c24.571 13.714 53.143 22.286 83.429 23.429-49.714-33.143-82.286-89.714-82.286-153.714 0-34.286 9.143-65.714 25.143-93.143 90.857 112 227.429 185.143 380.571 193.143-2.857-13.714-4.571-28-4.571-42.286 0-101.714 82.286-184.571 184.571-184.571 53.143 0 101.143 22.286 134.857 58.286 41.714-8 81.714-23.429 117.143-44.571-13.714 42.857-42.857 78.857-81.143 101.714 37.143-4 73.143-14.286 106.286-28.571z"></path>
                </svg>
                <svg
                  viewBox="0 0 877.7142857142857 1024"
                  className="home-icon16"
                >
                  <path d="M585.143 512c0-80.571-65.714-146.286-146.286-146.286s-146.286 65.714-146.286 146.286 65.714 146.286 146.286 146.286 146.286-65.714 146.286-146.286zM664 512c0 124.571-100.571 225.143-225.143 225.143s-225.143-100.571-225.143-225.143 100.571-225.143 225.143-225.143 225.143 100.571 225.143 225.143zM725.714 277.714c0 29.143-23.429 52.571-52.571 52.571s-52.571-23.429-52.571-52.571 23.429-52.571 52.571-52.571 52.571 23.429 52.571 52.571zM438.857 152c-64 0-201.143-5.143-258.857 17.714-20 8-34.857 17.714-50.286 33.143s-25.143 30.286-33.143 50.286c-22.857 57.714-17.714 194.857-17.714 258.857s-5.143 201.143 17.714 258.857c8 20 17.714 34.857 33.143 50.286s30.286 25.143 50.286 33.143c57.714 22.857 194.857 17.714 258.857 17.714s201.143 5.143 258.857-17.714c20-8 34.857-17.714 50.286-33.143s25.143-30.286 33.143-50.286c22.857-57.714 17.714-194.857 17.714-258.857s5.143-201.143-17.714-258.857c-8-20-17.714-34.857-33.143-50.286s-30.286-25.143-50.286-33.143c-57.714-22.857-194.857-17.714-258.857-17.714zM877.714 512c0 60.571 0.571 120.571-2.857 181.143-3.429 70.286-19.429 132.571-70.857 184s-113.714 67.429-184 70.857c-60.571 3.429-120.571 2.857-181.143 2.857s-120.571 0.571-181.143-2.857c-70.286-3.429-132.571-19.429-184-70.857s-67.429-113.714-70.857-184c-3.429-60.571-2.857-120.571-2.857-181.143s-0.571-120.571 2.857-181.143c3.429-70.286 19.429-132.571 70.857-184s113.714-67.429 184-70.857c60.571-3.429 120.571-2.857 181.143-2.857s120.571-0.571 181.143 2.857c70.286 3.429 132.571 19.429 184 70.857s67.429 113.714 70.857 184c3.429 60.571 2.857 120.571 2.857 181.143z"></path>
                </svg>
                <svg
                  viewBox="0 0 602.2582857142856 1024"
                  className="home-icon18"
                >
                  <path d="M548 6.857v150.857h-89.714c-70.286 0-83.429 33.714-83.429 82.286v108h167.429l-22.286 169.143h-145.143v433.714h-174.857v-433.714h-145.714v-169.143h145.714v-124.571c0-144.571 88.571-223.429 217.714-223.429 61.714 0 114.857 4.571 130.286 6.857z"></path>
                </svg>
              </div>
            </div>
          </header>
        </div>
      </div>
      <div className="hero-container section-container">
        <div className="home-thq-max-width-elm2 max-width">
          <div className="home-thq-content-elm1">
            <span className="home-thq-subtitle-elm beforeHeading">
              up-start finance system
            </span>
            <h1 className="home-thq-title-elm1">
              <span>
                Hello !
                <span
                  dangerouslySetInnerHTML={{
                    __html: " ",
                  }}
                />
              </span>
              <span className="home-text115">experience</span>
            </h1>
            <span className="home-thq-description-elm">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </span>
            <div className="home-container11">
              <button className="button button-gradient">Get started</button>
              <button className="button button-transparent">Log in</button>
            </div>
          </div>
          <div className="home-thq-image-elm1">
            <img
              alt="image"
              src="/hero-600w.png"
              className="home-thq-hero-image-elm1"
            />
            <img
              alt="image"
              src="/union-400w.png"
              className="home-thq-graphic-top-elm"
            />
            <img
              alt="image"
              src="/group%2018-1200w.png"
              className="home-image3"
            />
          </div>
        </div>
      </div>
      <div className="section-container">
        <div className="home-thq-max-width-elm3 max-width">
          <div className="home-thq-image-elm2">
            <img
              alt="image"
              src="/group%2020-1200w.png"
              className="home-thq-hero-image-elm2"
            />
          </div>
          <div className="home-thq-content-elm2">
            <span className="home-text116 beforeHeading">how it works</span>
            <h1 className="home-text117">
              <span>
                Pay and get paid
                <span
                  dangerouslySetInnerHTML={{
                    __html: " ",
                  }}
                />
              </span>
              <span className="home-text119">
                faster
                <span
                  dangerouslySetInnerHTML={{
                    __html: " ",
                  }}
                />
              </span>
              <span>than ever.</span>
            </h1>
            <span className="home-text121">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </span>
            <div className="home-container12">
              <button className="button-secondary button bg-transparent">
                Learn more
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="home-thq-section-elm2 section-container">
        <div className="home-thq-max-width-elm4 max-width">
          <div className="home-thq-content-elm3">
            <span className="home-text122 beforeHeading">save money</span>
            <h1 className="home-text123">
              <span className="home-text124">Earn cashback</span>
              <br></br>
              <span className="home-text126">from your favorite brands</span>
            </h1>
            <span className="home-text127">
              Amet minim mollit non deserunt ullamco est sit aliqua dolor do
              amet sint. Velit officia consequat duis enim velit mollit.
              Exercitation veniam consequat sunt nostrud amet.
            </span>
            <div className="home-container13">
              <button className="button-secondary button bg-transparent">
                See how
              </button>
            </div>
          </div>
          <div className="home-thq-image-elm3">
            <img
              alt="image"
              src="/group%2021-1200w.png"
              className="home-thq-hero-image-elm3"
            />
          </div>
        </div>
      </div>
      <div className="home-thq-section-elm3 section-container">
        <div className="home-thq-max-width-elm5 max-width">
          <div className="home-thq-image-elm4">
            <img
              alt="image"
              src="/jc-gellidon-fnc3yctccoi-unsplash%2014%20%5B1%5D-1200w.png"
              className="home-thq-hero-image-elm4"
            />
          </div>
          <div className="home-thq-content-elm4">
            <span className="home-text128 beforeHeading">get started</span>
            <h1 className="home-text129">Open your account today</h1>
            <div className="home-thq-step-elm1">
              <div className="home-thq-number-elm1">
                <span className="home-text130">1</span>
              </div>
              <div className="home-container14">
                <span className="home-thq-title-elm2">
                  Download UpStart App
                </span>
                <span className="home-text131">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                </span>
              </div>
            </div>
            <div className="home-thq-step-elm2">
              <div className="home-thq-number-elm2">
                <span className="home-text132">2</span>
              </div>
              <div className="home-container15">
                <span className="home-thq-title-elm3">
                  Create your free account
                </span>
                <span className="home-text133">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                </span>
              </div>
            </div>
            <div className="home-thq-step-elm3">
              <div className="home-thq-number-elm3">
                <span className="home-text134">3</span>
              </div>
              <div className="home-container16">
                <span className="home-thq-title-elm4">
                  Link your existing credit cards
                </span>
                <span className="home-text135">
                  Amet minim mollit non deserunt ullamco est sit aliqua dolor do
                  amet sint. Velit officia consequat duis enim velit mollit.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="section-container">
        <div className="home-thq-max-width-elm6 max-width">
          <span className="home-text136 beforeHeading">get started</span>
          <h1 className="home-text137">
            <span>No matter what you do,</span>
            <br></br>
            <span>UpStart will save you money</span>
          </h1>
          <div className="home-thq-cards-container-elm">
            <Card rootClassName="cardroot-class-name"></Card>
            <Card text="Personal" rootClassName="cardroot-class-name2"></Card>
            <Card text="Family" rootClassName="cardroot-class-name1"></Card>
          </div>
        </div>
      </div>
      <div className="home-thq-section-elm5 section-container">
        <div className="home-thq-max-width-elm7 max-width">
          <div className="home-thq-faq-elm">
            <div className="home-thq-questions-elm">
              <span className="home-text140 beforeHeading">faq</span>
              <h1 className="home-text141">
                <span className="home-text142">
                  Frequently Asked
                  <span
                    dangerouslySetInnerHTML={{
                      __html: " ",
                    }}
                  />
                </span>
                <br></br>
                <span className="home-text144">Questions</span>
              </h1>
              <div data-role="Accordion" className="question">
                <div
                  data-type="accordion-header"
                  className="home-thq-trigger-elm1"
                >
                  <span className="home-text145">
                    Is this a Free or Paid service?
                  </span>
                  <svg viewBox="0 0 1024 1024" className="home-icon20">
                    <path d="M810 554h-256v256h-84v-256h-256v-84h256v-256h84v256h256v84z"></path>
                  </svg>
                </div>
                <div data-type="accordion-content" className="question-content">
                  <span className="home-text146">
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor
                    do amet sint. Velit officia consequat duis enim velit
                    mollit.
                  </span>
                </div>
              </div>
              <div data-role="Accordion" className="question">
                <div
                  data-type="accordion-header"
                  className="home-thq-trigger-elm2"
                >
                  <span className="home-text147">
                    Do you operate in United Stated?
                  </span>
                  <svg viewBox="0 0 1024 1024" className="home-icon22">
                    <path d="M810 554h-256v256h-84v-256h-256v-84h256v-256h84v256h256v84z"></path>
                  </svg>
                </div>
                <div data-type="accordion-content" className="question-content">
                  <span className="home-text148">
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor
                    do amet sint. Velit officia consequat duis enim velit
                    mollit.
                  </span>
                </div>
              </div>
              <div data-role="Accordion" className="question">
                <div
                  data-type="accordion-header"
                  className="home-thq-trigger-elm3"
                >
                  <span className="home-text149">
                    Is this a globally available bank?
                  </span>
                  <svg viewBox="0 0 1024 1024" className="home-icon24">
                    <path d="M810 554h-256v256h-84v-256h-256v-84h256v-256h84v256h256v84z"></path>
                  </svg>
                </div>
                <div data-type="accordion-content" className="question-content">
                  <span className="home-text150">
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor
                    do amet sint. Velit officia consequat duis enim velit
                    mollit.
                  </span>
                </div>
              </div>
              <div data-role="Accordion" className="question">
                <div
                  data-type="accordion-header"
                  className="home-thq-trigger-elm4"
                >
                  <span className="home-text151">
                    Do you have an iOS or Android app?
                  </span>
                  <svg viewBox="0 0 1024 1024" className="home-icon26">
                    <path d="M810 554h-256v256h-84v-256h-256v-84h256v-256h84v256h256v84z"></path>
                  </svg>
                </div>
                <div data-type="accordion-content" className="question-content">
                  <span className="home-text152">
                    Amet minim mollit non deserunt ullamco est sit aliqua dolor
                    do amet sint. Velit officia consequat duis enim velit
                    mollit.
                  </span>
                </div>
              </div>
            </div>
            <img
              alt="image"
              src="/group%202-1200w.png"
              className="home-image4"
            />
          </div>
          <div className="home-thq-banner-elm">
            <span className="home-text153 beforeHeading">get started</span>
            <h1 className="home-text154">
              <span>Push your finances to</span>
              <br></br>
              <span>the next level.</span>
            </h1>
            <span className="home-text158">
              <span>
                Amet minim mollit non deserunt ullamco est sit
                <span
                  dangerouslySetInnerHTML={{
                    __html: " ",
                  }}
                />
              </span>
              <br></br>
              <span>
                aliqua dolor do amet sint.
                <span
                  dangerouslySetInnerHTML={{
                    __html: " ",
                  }}
                />
              </span>
            </span>
            <div className="home-thq-btns-elm">
              <button className="home-button18 button button-transparent">
                See all plans
              </button>
              <button className="home-button19 button button-gradient">
                Get started
              </button>
            </div>
          </div>
        </div>
      </div>
      <footer className="home-thq-footer-elm">
        <div className="home-thq-links-container-elm">
          <div className="home-thq-container-elm1">
            <div className="footer-column">
              <span className="home-text162">Product</span>
              <span className="home-text163">How it works</span>
              <span className="home-text164">Features</span>
              <span className="home-text165">Pricing</span>
              <span className="home-text166">Blog</span>
              <span>FAQ</span>
            </div>
            <div className="footer-column">
              <span className="home-text168">App</span>
              <span className="home-text169">Download iOS app</span>
              <span className="home-text170">Download Android app</span>
              <span className="home-text171">Log in to Portal</span>
              <span className="home-text172">Administrative</span>
              <span>Legal</span>
            </div>
            <div className="footer-column">
              <span className="home-text174">Company</span>
              <span className="home-text175">About us</span>
              <span className="home-text176">Culture</span>
              <span className="home-text177">Code of conduct</span>
              <span className="home-text178">Careers</span>
              <span className="home-text179">News</span>
              <span>Contact</span>
            </div>
            <div className="footer-column">
              <span className="home-text181">Invest</span>
              <span className="home-text182">Commodity</span>
              <span className="home-text183">Savings</span>
              <span className="home-text184">
                <span>Taxes and fees</span>
                <br></br>
                <span></span>
              </span>
              <span className="home-text187">
                <span>Currency exchange</span>
              </span>
              <span>Community</span>
            </div>
            <div className="footer-column">
              <span className="home-text190">Security</span>
              <span className="home-text191">Security status</span>
              <span className="home-text192">ISO</span>
              <span className="home-text193">System status</span>
              <span>Customer Help</span>
            </div>
            <div className="footer-column">
              <span className="home-text195">Follow</span>
              <span className="home-text196">Instagram</span>
              <span className="home-text197">Twitter</span>
              <span className="home-text198">Facebook</span>
              <span className="home-text199">Tik Tok</span>
              <span className="home-text200">Linkedln</span>
              <span>Youtube</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
