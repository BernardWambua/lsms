import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Divider from '@mui/material/Divider';
import Drawer from '@mui/material/Drawer';
import IconButton from '@mui/material/IconButton';
import List from '@mui/material/List';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemText from '@mui/material/ListItemText';
import ListSubheader from '@mui/material/ListSubheader';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import useMediaQuery from '@mui/material/useMediaQuery';
import { alpha, useTheme } from '@mui/material/styles';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import MenuIcon from '@mui/icons-material/Menu';
import { NavLink, matchPath, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from './auth/authContext';
import Logo from '../brand/Logo';

// Every link once, with the roles that see it. Groups keep this order; links keep their order within a group.
const LINKS = [
  { to: '/', label: 'Dashboard', roles: ['admin'] },
  { to: '/', label: 'Home', roles: ['manager', 'employee'] },
  { to: '/', label: 'Organisations', roles: ['superadmin'] },
  { group: 'Organisation', to: '/org-structure', label: 'Org structure', roles: ['admin'] },
  { group: 'Organisation', to: '/org-units', label: 'Org units', roles: ['admin', 'manager', 'employee'] },
  { group: 'Organisation', to: '/job-roles', label: 'Job roles', roles: ['admin', 'manager', 'employee'] },
  { group: 'Organisation', to: '/people', label: 'People', roles: ['admin'] },
  { group: 'Skills', to: '/my-skills', label: 'My skills', roles: ['manager', 'employee'] },
  { group: 'Skills', to: '/skills', label: 'Skills', roles: ['admin', 'manager', 'employee'] },
  { group: 'Skills', to: '/questionnaires', label: 'Questionnaires', roles: ['admin', 'manager', 'employee'] },
  { group: 'Skills', to: '/ratings', label: 'Ratings', roles: ['admin'] },
  { group: 'Skills', to: '/ratings', label: 'Staff ratings', roles: ['manager'] },
  { group: 'Training', to: '/my-training', label: 'My training', roles: ['manager', 'employee'] },
  { group: 'Training', to: '/training-plans', label: 'Training plan', roles: ['admin', 'manager'] },
  { group: 'Reports', to: '/reports/tna', label: 'TNA report', roles: ['admin', 'manager'] },
  { group: 'Admin', to: '/classification', label: 'Classification', roles: ['admin'] },
  { group: 'Admin', to: '/imports', label: 'Import', roles: ['admin'] },
  { group: 'Admin', to: '/license', label: 'Licence', roles: ['admin'] },
];

// Detail pages that belong to a link without sharing its path prefix.
const ALSO_ACTIVE = { '/training-plans': ['/training-programmes'] };

const ROLE_LABELS = { superadmin: 'Super admin', admin: 'Admin', manager: 'Manager', employee: 'Employee' };

// Top-level entries for a role: plain links, and groups of links. Groups with no links for the role are left out.
export function navFor(role) {
  const entries = [];
  LINKS.filter((link) => link.roles.includes(role)).forEach((link) => {
    if (!link.group) {
      entries.push({ link });
      return;
    }
    const group = entries.find((entry) => entry.label === link.group);
    if (group) group.links.push(link);
    else entries.push({ label: link.group, links: [link] });
  });
  return entries;
}

function isActive(link, pathname) {
  if (link.to === '/') return pathname === '/';
  return [link.to, ...(ALSO_ACTIVE[link.to] || [])].some((path) => matchPath({ path, end: false }, pathname));
}

// Links sit quietly in grey; the current one takes the brand blue.
const linkSx = (theme) => ({ color: 'text.secondary', '&:hover': { color: 'text.primary', bgcolor: theme.palette.action.hover } });
const activeSx = (theme) => ({ color: 'primary.main', bgcolor: alpha(theme.palette.primary.main, 0.08) });

function GroupMenu({ label, links, pathname }) {
  const [anchor, setAnchor] = React.useState(null);
  const active = links.some((link) => isActive(link, pathname));
  const id = `nav-${label.toLowerCase()}`;
  return (
    <>
      <Button
        aria-controls={anchor ? id : undefined}
        aria-haspopup="true"
        aria-expanded={anchor ? 'true' : undefined}
        endIcon={<KeyboardArrowDownIcon />}
        onClick={(event) => setAnchor(event.currentTarget)}
        sx={(theme) => ({ ...linkSx(theme), ...(active ? activeSx(theme) : {}) })}
      >
        {label}
      </Button>
      <Menu id={id} anchorEl={anchor} open={!!anchor} onClose={() => setAnchor(null)}>
        {links.map((link) => (
          <MenuItem
            key={link.label}
            component={NavLink}
            to={link.to}
            selected={isActive(link, pathname)}
            onClick={() => setAnchor(null)}
          >
            {link.label}
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}

function NavDrawer({ open, onClose, entries, pathname }) {
  const item = (link, nested) => (
    <ListItemButton
      key={`${link.to}-${link.label}`}
      component={NavLink}
      to={link.to}
      end={link.to === '/'}
      selected={isActive(link, pathname)}
      onClick={onClose}
      sx={nested ? { pl: 3 } : undefined}
    >
      <ListItemText primary={link.label} />
    </ListItemButton>
  );
  return (
    <Drawer open={open} onClose={onClose}>
      <Box sx={{ width: 260 }} role="navigation" aria-label="Main menu">
        <Box sx={{ px: 2, py: 2 }}><Logo size={28} tagline /></Box>
        {entries.map((entry) => (entry.link ? (
          <List key={entry.link.label} dense>{item(entry.link)}</List>
        ) : (
          <React.Fragment key={entry.label}>
            <Divider />
            <List dense subheader={<ListSubheader>{entry.label}</ListSubheader>}>
              {entry.links.map((link) => item(link, true))}
            </List>
          </React.Fragment>
        )))}
      </Box>
    </Drawer>
  );
}

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const theme = useTheme();
  const narrow = useMediaQuery(theme.breakpoints.down('md'));
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const entries = role ? navFor(role) : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky">
      <Toolbar sx={{ gap: 1, minHeight: { xs: 60, md: 64 } }}>
        {narrow && entries.length > 0 && (
          <IconButton edge="start" aria-label="Open menu" onClick={() => setDrawerOpen(true)}>
            <MenuIcon />
          </IconButton>
        )}
        <Box
          component="button"
          type="button"
          aria-label="LSMS home"
          onClick={() => navigate('/')}
          sx={{ border: 0, bgcolor: 'transparent', p: 0, mr: 2, cursor: 'pointer', display: 'flex', font: 'inherit' }}
        >
          <Logo size={30} />
        </Box>
        <Box sx={{ flexGrow: 1, display: 'flex', gap: 0.5, flexWrap: 'wrap' }}>
          {!narrow && entries.map((entry) => (entry.link ? (
            <Button
              key={entry.link.label}
              component={NavLink}
              to={entry.link.to}
              end={entry.link.to === '/'}
              sx={(theme) => ({ ...linkSx(theme), '&.active': activeSx(theme) })}
            >
              {entry.link.label}
            </Button>
          ) : (
            <GroupMenu key={entry.label} label={entry.label} links={entry.links} pathname={pathname} />
          )))}
        </Box>
        {user ? (
          <>
            {!narrow && <Typography variant="body2" fontWeight={500}>{user.username}</Typography>}
            <Chip size="small" label={ROLE_LABELS[role]} color="secondary" variant="outlined" />
            <Button variant="outlined" size="small" onClick={handleLogout}>Logout</Button>
          </>
        ) : (
          <Button variant="contained" onClick={() => navigate('/login')}>Login</Button>
        )}
      </Toolbar>
      {narrow && <NavDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} entries={entries} pathname={pathname} />}
    </AppBar>
  );
}
