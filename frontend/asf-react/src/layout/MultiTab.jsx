import React, { useCallback, useEffect, useMemo } from 'react';
import { Tabs } from 'antd';
import { useNavigate, useLocation } from 'react-router';
import PropTypes from 'prop-types';

const TAB_STORAGE_KEY = 'pro_multitab_panes';

function getStorageTabs() {
  try {
    const raw = sessionStorage.getItem(TAB_STORAGE_KEY);
    if (raw) return JSON.parse(raw);
  } catch { /* ignore */ }
  return [];
}

function setStorageTabs(tabs) {
  try {
    sessionStorage.setItem(TAB_STORAGE_KEY, JSON.stringify(tabs));
  } catch { /* ignore */ }
}

export default function MultiTab({ tabs, activeKey, onEdit, onTabClick }) {
  const items = useMemo(
    () =>
      tabs.map((tab) => ({
        key: tab.key,
        label: tab.label,
        closable: tab.closable !== false,
      })),
    [tabs]
  );
  return (
    <Tabs
      type="editable-card"
      hideAdd
      activeKey={activeKey}
      onEdit={onEdit}
      onTabClick={onTabClick}
      items={items}
      style={{ marginBottom: 0 }}
    />
  );
}
MultiTab.propTypes = {
  tabs: PropTypes.arrayOf(PropTypes.shape({ key: PropTypes.string, label: PropTypes.node, closable: PropTypes.bool })),
  activeKey: PropTypes.string,
  onEdit: PropTypes.func,
  onTabClick: PropTypes.func,
};

export function useMultiTab(menuDataFlat, t) {
  const location = useLocation();
  const navigate = useNavigate();
  const pathname = location.pathname + (location.search || '');

  const getTitleByPath = useCallback(
    (path) => {
      const routePath = path.split('?')[0];
      const exact = menuDataFlat.find((item) => item.path === routePath);
      if (exact) return exact.name;
      if (routePath === '/') return t('common.home');
      if (routePath === '/user/center') return t('common.user.center');
      const parent = menuDataFlat
        .filter((item) => routePath.startsWith(item.path + '/'))
        .sort((a, b) => b.path.length - a.path.length)[0];
      return parent?.name;
    },
    [menuDataFlat, t]
  );

  const [tabList, setTabList] = React.useState(() => {
    const stored = getStorageTabs();
    if (stored.length) return stored;
    return [{ key: '/', closable: false }];
  });

  const [activeKey, setActiveKey] = React.useState(pathname || '/');

  useEffect(() => {
    if (!pathname) return;
    setTabList((prev) => {
      if (prev.some((tab) => tab.key === pathname)) return prev;
      const next = [
        ...prev.map((tab) => (tab.key === '/' ? { ...tab, closable: true } : tab)),
        { key: pathname, closable: true },
      ];
      setStorageTabs(next);
      return next;
    });
    setActiveKey(pathname);
  }, [pathname]);

  const onEdit = useCallback(
    (targetKey, action) => {
      if (action !== 'remove') return;
      setTabList((prev) => {
        const list = prev.filter((t) => t.key !== targetKey);
        const next = list.length ? list : [{ key: '/', closable: false }];
        setStorageTabs(next);
        const activeIdx = prev.findIndex((t) => t.key === targetKey);
        const nextKey = activeKey === targetKey
          ? (next[Math.max(0, activeIdx - 1)]?.key || '/')
          : activeKey;
        setActiveKey(nextKey);
        navigate(nextKey);
        return next;
      });
    },
    [activeKey, navigate]
  );

  const onTabClick = useCallback(
    (key) => {
      setActiveKey(key);
      navigate(key);
    },
    [navigate]
  );

  const addTab = useCallback(
    (path, label) => {
      setTabList((prev) => {
        const exists = prev.some((p) => p.key === path);
        if (exists) return prev;
        const next = [...prev, { key: path, label, closable: true }];
        setStorageTabs(next);
        return next;
      });
      setActiveKey(path);
      navigate(path);
    },
    [navigate]
  );

  const localizedTabs = useMemo(() => tabList.map((tab) => ({
    ...tab,
    label: getTitleByPath(tab.key) || tab.label || tab.key,
  })), [tabList, getTitleByPath]);

  return { tabList: localizedTabs, activeKey, onEdit, onTabClick, addTab };
}
