// Assemble the PackQ design-system components into the global namespace the
// screens expect: `window.PackQDesignSystem_f54bd0`. This replaces the prebuilt
// `_ds_bundle.js` from the design zip — same components, same namespace, but
// bundled by Vite from the readable component source.
import { Avatar } from './core/Avatar.jsx';
import { Badge } from './core/Badge.jsx';
import { Button } from './core/Button.jsx';
import { IconButton } from './core/IconButton.jsx';
import { ProgressBar } from './core/ProgressBar.jsx';
import { Checkbox } from './forms/Checkbox.jsx';
import { Input } from './forms/Input.jsx';
import { NumberStepper } from './forms/NumberStepper.jsx';
import { SearchInput } from './forms/SearchInput.jsx';
import { Select } from './forms/Select.jsx';
import { NavItem } from './navigation/NavItem.jsx';
import { SegmentedControl } from './navigation/SegmentedControl.jsx';
import { Tabs } from './navigation/Tabs.jsx';
import { BoxCard } from './packaging/BoxCard.jsx';
import { ChatBubble } from './packaging/ChatBubble.jsx';
import { ColorSwatch } from './packaging/ColorSwatch.jsx';
import { ToolButton } from './packaging/ToolButton.jsx';

window.PackQDesignSystem_f54bd0 = {
  Avatar, Badge, Button, IconButton, ProgressBar,
  Checkbox, Input, NumberStepper, SearchInput, Select,
  NavItem, SegmentedControl, Tabs,
  BoxCard, ChatBubble, ColorSwatch, ToolButton,
};
