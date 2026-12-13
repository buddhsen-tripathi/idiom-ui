"use client";
import * as design from "./cf/index";
import { type Appearance, Scope, type ThemeProps } from "./lib/kit";

const theme: Appearance = {};

export function Theme(props: ThemeProps) {
  return <Scope {...props} site={design.site} theme={theme} />;
}

export const {
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  DialogClose,
  Dropdown,
  Input,
  InputArea,
  Radio,
  Switch,
  Table,
  Tabs,
} = design;
