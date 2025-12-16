import { defineConfig } from "eslint/config";
//  @ts-check
import pluginQuery from '@tanstack/eslint-plugin-query'
import { tanstackConfig } from '@tanstack/eslint-config'

export default defineConfig ([
  ...pluginQuery.configs['flat/recommended'],
  ...tanstackConfig
])