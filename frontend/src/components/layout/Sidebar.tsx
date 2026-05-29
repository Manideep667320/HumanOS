import React from 'react';
import { NavLink } from 'react-router-dom';
import clsx from 'clsx';

export const Sidebar: React.FC = () => {
  const getNavClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'flex items-center gap-3 px-3 py-2.5 rounded-lg font-label-md text-label-md transition-all group duration-200',
      isActive
        ? 'nav-item-active'
        : 'text-on-surface-variant/60 hover:bg-white/5 hover:text-on-surface nav-item-inactive'
    );

  const getIconClass = ({ isActive }: { isActive: boolean }) =>
    clsx(
      'material-symbols-outlined transition-all duration-200 text-[20px]',
      !isActive && 'group-hover:translate-x-1'
    );

  const getTextClass = ({ isActive }: { isActive: boolean }) =>
    clsx('transition-all duration-200', !isActive && 'group-hover:translate-x-1');

  return (
    <nav className="hidden md:flex fixed left-0 top-0 h-full w-64 z-40 bg-surface-container/70 backdrop-blur-2xl border-r border-white/5 shadow-2xl shadow-primary/5 flex-col py-8 px-4 gap-stack-gap-lg">
      {/* Brand/Header */}
      <div className="flex items-center gap-3 px-2 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-container to-secondary-container flex items-center justify-center border border-white/10 shadow-[0_0_15px_rgba(82,141,255,0.3)]">
          <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>
            psychology
          </span>
        </div>
        <div>
          <h1 className="font-headline-md text-headline-md text-primary truncate">Core Interface</h1>
          <p className="font-label-sm text-label-sm text-tertiary flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-tertiary ai-pulse"></span>
            System Active
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 flex flex-col gap-1 mt-4">
        <NavLink to="/dashboard" className={getNavClass} end>
          {(props) => (
            <>
              <span className={getIconClass(props)} style={props.isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>dashboard</span>
              <span className={getTextClass(props)}>Dashboard</span>
            </>
          )}
        </NavLink>
        <NavLink to="/neural-link" className={getNavClass}>
          {(props) => (
            <>
              <span className={getIconClass(props)} style={props.isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>psychology</span>
              <span className={getTextClass(props)}>Neural Link</span>
            </>
          )}
        </NavLink>
        <NavLink to="/compute" className={getNavClass}>
          {(props) => (
            <>
              <span className={getIconClass(props)} style={props.isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>memory</span>
              <span className={getTextClass(props)}>Compute</span>
            </>
          )}
        </NavLink>
        <NavLink to="/archives" className={getNavClass}>
          {(props) => (
            <>
              <span className={getIconClass(props)} style={props.isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>folder_open</span>
              <span className={getTextClass(props)}>Archives</span>
            </>
          )}
        </NavLink>
        <NavLink to="/settings" className={getNavClass}>
          {(props) => (
            <>
              <span className={getIconClass(props)} style={props.isActive ? { fontVariationSettings: "'FILL' 1" } : {}}>settings</span>
              <span className={getTextClass(props)}>Settings</span>
            </>
          )}
        </NavLink>
      </div>

      {/* Footer Actions */}
      <div className="flex flex-col gap-4 mt-auto">
        <button className="w-full py-2.5 px-4 rounded-lg bg-gradient-to-b from-primary-container to-inverse-primary text-white font-label-md text-label-md shadow-[0_0_20px_rgba(82,141,255,0.2)] hover:shadow-[0_0_30px_rgba(82,141,255,0.4)] transition-all flex items-center justify-center gap-2 border-t border-white/20">
          <span className="material-symbols-outlined text-[18px]">upgrade</span>
          Upgrade Core
        </button>
        <div className="h-px w-full bg-white/5 my-2"></div>
        <div className="flex flex-col gap-1 font-label-md text-label-md">
          <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant/60 hover:bg-white/5 hover:text-on-surface transition-all group duration-200">
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-all duration-200">help_outline</span>
            <span className="group-hover:translate-x-1 transition-all duration-200">Support</span>
          </button>
          <button className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-lg text-on-surface-variant/60 hover:bg-white/5 hover:text-on-surface transition-all group duration-200">
            <span className="material-symbols-outlined text-[18px] group-hover:translate-x-1 transition-all duration-200">terminal</span>
            <span className="group-hover:translate-x-1 transition-all duration-200">Logs</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
