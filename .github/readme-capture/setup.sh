#!/usr/bin/env bash
curl -fsS --retry 2 --max-time 25 https://alirezakalaiee-dev.vercel.app/ >"$RUNNER_TEMP/preview-portfolio.html"
