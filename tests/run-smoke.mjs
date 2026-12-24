import {build} from 'esbuild'
import {spawnSync} from 'node:child_process'
import {rmSync} from 'node:fs'
const out='tests/.smoke.mjs'
try {
  await build({entryPoints:['tests/smoke.tsx'],bundle:true,packages:'external',platform:'node',format:'esm',jsx:'automatic',outfile:out,define:{'import.meta.env':JSON.stringify({VITE_API_BASE_URL:'/api/v1/',VITE_SITE_URL:'https://proloera.in',VITE_GA_MEASUREMENT_ID:'',DEV:false}),'process.env.NODE_ENV':'"production"'}})
  const result=spawnSync(process.execPath,[out],{stdio:'inherit'})
  process.exitCode=result.status??1
} finally {rmSync(out,{force:true})}
