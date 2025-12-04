import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

// Layout
import MainLayout from "../layout/MainLayout";

// Main Pages
import Home from "../pages/Home";
import About from "../pages/About";
import Services from "../pages/Services";
import Contact from "../pages/Contact";
import Blog from "../pages/Blog";
import BlogPost from "../pages/BlogPost";
import FinancialTools from "../pages/FinancialTools";
import NotFound from "../pages/NotFound";

// Service Pages
import MutualFunds from "../pages/services/MutualFunds";
import AIFPMS from "../pages/services/AIFPMS";
import AlternateInvestment from "../pages/services/AlternateInvestment";
import ModelPortfolio from "../pages/services/ModelPortfolio";
import Equity from "../pages/services/Equity";
import DematAccount from "../pages/services/DematAccount";
import LifeInsurance from "../pages/services/LifeInsurance";
import FixedDeposit from "../pages/services/FixedDeposit";
import Will from "../pages/services/Will";
import NPS from "../pages/services/NPS";
import P2PLending from "../pages/services/P2PLending";
import LoanAgainstSecurities from "../pages/services/LoanAgainstSecurities";
import SavingsAccount from "../pages/services/SavingsAccount";
import PANCard from "../pages/services/PANCard";

const AppRouter = () => {
  return (
    <Routes>
      {/* Main Layout Routes */}
      <Route path="/" element={<MainLayout />}>
        
        {/* ========== MAIN PAGES ========== */}
        
        {/* Home */}
        <Route index element={<Home />} />

        {/* About */}
        <Route path="about" element={<About />} />
        <Route path="about-us" element={<About />} />

        {/* Services */}
        <Route path="services" element={<Services />} />

        {/* Blog */}
        <Route path="blog" element={<Blog />} />
        <Route path="blog/:slug" element={<BlogPost />} />

        {/* Financial Tools */}
        <Route path="tools" element={<FinancialTools />} />
        <Route path="tools/:toolName" element={<FinancialTools />} />
        <Route path="calculators" element={<FinancialTools />} />
        <Route path="calculators/:toolName" element={<FinancialTools />} />

        {/* Contact */}
        <Route path="contact" element={<Contact />} />
        <Route path="contact-us" element={<Contact />} />

        
        {/* ========== SERVICE DETAIL PAGES ========== */}
        
        {/* Mutual Funds */}
        <Route path="services/mutual-funds" element={<MutualFunds />} />
        <Route path="services/mutual-fund" element={<MutualFunds />} />
        <Route path="services/mf" element={<MutualFunds />} />
        <Route path="services/sip" element={<MutualFunds />} />

        {/* AIF / PMS */}
        <Route path="services/aif-pms" element={<AIFPMS />} />
        <Route path="services/aif" element={<AIFPMS />} />
        <Route path="services/pms" element={<AIFPMS />} />
        <Route path="services/alternate-investment" element={<AlternateInvestment />} />
        <Route path="services/alternative-investment" element={<AlternateInvestment />} />

        {/* Model Portfolio */}
        <Route path="services/model-portfolio" element={<ModelPortfolio />} />
        <Route path="services/portfolio" element={<ModelPortfolio />} />

        {/* Equity */}
        <Route path="services/equity" element={<Equity />} />
        <Route path="services/equity-bse-nse" element={<Equity />} />
        <Route path="services/stocks" element={<Equity />} />
        <Route path="services/shares" element={<Equity />} />
        <Route path="services/trading" element={<Equity />} />

        {/* Demat Account */}
        <Route path="services/demat-account" element={<DematAccount />} />
        <Route path="services/demat" element={<DematAccount />} />
        <Route path="services/trading-account" element={<DematAccount />} />

        {/* Life Insurance */}
        <Route path="services/insurance" element={<LifeInsurance />} />
        <Route path="services/life-insurance" element={<LifeInsurance />} />
        <Route path="services/term-insurance" element={<LifeInsurance />} />
        <Route path="services/health-insurance" element={<LifeInsurance />} />

        {/* Fixed Deposit */}
        <Route path="services/fixed-deposit" element={<FixedDeposit />} />
        <Route path="services/fd" element={<FixedDeposit />} />
        <Route path="services/fixed-deposits" element={<FixedDeposit />} />

        {/* Will Making */}
        <Route path="services/will-making" element={<Will />} />
        <Route path="services/will" element={<Will />} />
        <Route path="services/estate-planning" element={<Will />} />

        {/* NPS */}
        <Route path="services/nps" element={<NPS />} />
        <Route path="services/national-pension-scheme" element={<NPS />} />
        <Route path="services/pension" element={<NPS />} />

        {/* P2P Lending */}
        <Route path="services/p2p-lending" element={<P2PLending />} />
        <Route path="services/peer-to-peer-lending" element={<P2PLending />} />
        <Route path="services/p2p" element={<P2PLending />} />

        {/* Loan Against Securities */}
        <Route path="services/loan-against-securities" element={<LoanAgainstSecurities />} />
        <Route path="services/loan" element={<LoanAgainstSecurities />} />
        <Route path="services/las" element={<LoanAgainstSecurities />} />
        <Route path="services/overdraft" element={<LoanAgainstSecurities />} />

        {/* Savings & Current Account */}
        <Route path="services/savings-account" element={<SavingsAccount />} />
        <Route path="services/current-account" element={<SavingsAccount />} />
        <Route path="services/bank-account" element={<SavingsAccount />} />
        <Route path="services/savings" element={<SavingsAccount />} />

        {/* PAN Card */}
        <Route path="services/pan-card" element={<PANCard />} />
        <Route path="services/pan" element={<PANCard />} />
        <Route path="services/pan-services" element={<PANCard />} />


        {/* ========== ERROR PAGES ========== */}
        
        {/* 404 Not Found */}
        <Route path="404" element={<NotFound />} />
        <Route path="not-found" element={<NotFound />} />
        
        {/* Catch all unknown routes */}
        <Route path="*" element={<Navigate to="/404" replace />} />
        
      </Route>
    </Routes>
  );
};

export default AppRouter;
