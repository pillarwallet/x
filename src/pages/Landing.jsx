import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled, { keyframes } from 'styled-components';
import { GlobalStyles } from '../components/LandingPage/GlobalStyles';
import '../styles/landing/tailwind.css';

// components
import { Header } from '../components/LandingPage/Header';
import { Footer } from '../components/LandingPage/Footer';

// utils

// Styled components for loading state
const LoadingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background: #0a0a0a;
  gap: 24px;
`;

const spin = keyframes`
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
`;

const Spinner = styled.div`
  width: 48px;
  height: 48px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: ${spin} 1s linear infinite;
`;

const LoadingText = styled.p`
  color: #ffffff;
  font-size: 18px;
  font-weight: 500;
  margin: 0;
`;

export default function LandingPage() {
  const navigate = useNavigate();
  const [isLoadingAuth, setIsLoadingAuth] = useState(false);

  useEffect(() => {
    // Check if we're in React Native webview
    const searchParams = new URLSearchParams(window.location.search);
    const devicePlatform = searchParams.get('devicePlatform');
    const hasDevicePlatformInUrl =
      devicePlatform === 'ios' || devicePlatform === 'android';
    const hasDevicePlatformInStorage =
      !!localStorage.getItem('DEVICE_PLATFORM');
    const eoaAddress = searchParams.get('eoaAddress');

    const isReactNativeApp =
      hasDevicePlatformInUrl || hasDevicePlatformInStorage;

    if (isReactNativeApp) {
      setIsLoadingAuth(true);

      // Store device platform if coming from URL
      if (hasDevicePlatformInUrl) {
        localStorage.setItem('DEVICE_PLATFORM', devicePlatform);
      }

      // If eoaAddress provided, persist it so Main can pick it up
      if (eoaAddress) {
        localStorage.setItem('EOA_ADDRESS', eoaAddress);
      }

      navigate('/');
      return undefined;
    }
    return undefined;
  }, [navigate]);

  // Show loading state if authenticating via React Native
  if (isLoadingAuth) {
    return (
      <>
        <GlobalStyles />
        <LoadingContainer>
          <Spinner />
          <LoadingText>Just a moment</LoadingText>
        </LoadingContainer>
      </>
    );
  }

  return (
    <>
      {/* Global Styles */}
      <GlobalStyles />

      {/* Header */}
      <Header />

      {/* Hero Section */}
      <section className="home_hero">
        <div className="container">
          <div className="home_hero__wrapper">
            <div className="home_hero__content">
              <h1>
                PillarX wallet will be discontinued on
                February&nbsp;8,&nbsp;2027, at&nbsp;12:00&nbsp;UTC.
              </h1>
              <p>
                If you use PillarX (formerly known as Pillar wallet), please
                review your accounts and prepare a compatible alternative wallet
                before the shutdown. Read the shutdown instructions and FAQ.
              </p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <a
                  href="https://blog.pillarx.app/pillarx-wallet-closes-on-8-february-2027-what-you-need-to-know/"
                  className="cta home_hero__cta plausible-event-name=Home+Get+Started"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Shutdown instructions</span>
                </a>
                <a
                  href="https://docs.pillar.fi/pillarx-wallet-shutdown-faq"
                  className="cta home_hero__cta plausible-event-name=Home+Get+Started"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>FAQ</span>
                </a>
              </div>
            </div>
            <div className="home_hero__image">
              <img src="https://cdn.pillarx.app/home-hero.webp" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="home_about scroll_margin" id="about">
        <div className="container">
          <div className="home_about__wrapper">
            <h2>The Story Behind PillarX</h2>
            <p>
              PillarX began with{' '}
              <a
                href="https://pillar.fi/?utm_source=pillarx.app&utm_medium=website&utm_campaign=home_page"
                target="_blank"
                rel="noreferrer"
              >
                Pillar Wallet
              </a>{' '}
              in 2017, one of the first EVM-compatible wallets. The team quickly
              identified the usability challenges faced by EOAs, leading to the
              introduction of Smart Accounts. This evolved into a smart contract
              wallet, unlocking advanced features and setting the stage for
              innovative use cases that would define the future of Web3, even
              before Layer 1s and Layer 2s became mainstream. <br />
              <br />
              But the team didn’t stop there. The goal was to make the Web3
              experience even better and more accessible. Enter PillarX, a
              complete upgrade to the Pillar Wallet, designed to empower users
              with a seamless, intuitive, and cutting-edge platform for all
              things Web3.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </>
  );
}
