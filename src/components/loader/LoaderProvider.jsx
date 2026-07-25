"use client";

import { useEffect, useState } from "react";

import PortfolioLoader from "./PortfolioLoader";

const LoaderProvider = ({ children }) => {

  const [loading, setLoading] = useState(false);

  const [mounted, setMounted] = useState(false);

  useEffect(() => {

    setMounted(true);

    const visited = sessionStorage.getItem("portfolio-loader");

    if (!visited) {

      setLoading(true);

      const timer = setTimeout(() => {

        sessionStorage.setItem("portfolio-loader", "true");

        setLoading(false);

      }, 1800);

      return () => clearTimeout(timer);

    }

  }, []);

  if (!mounted) {

    return null;

  }

  if (loading) {

    return <PortfolioLoader />;

  }

  return children;

};

export default LoaderProvider;