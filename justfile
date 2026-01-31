# Nomadian - Frontend
# Run commands with: just <command>

set shell := ["sh", "-c"]
set windows-shell := ["powershell.exe", "-NoLogo", "-Command"]

# =============================================================================
# Development
# =============================================================================

# Install dependencies
install:
    bun install

# Start local development server
dev:
    bun run dev

# Run type checking
typecheck:
    bun run typecheck

# Run linting
lint:
    bun run lint

# Build for production
build:
    bun run build

# Preview production build
preview:
    bun run preview

# Full quality check
qa: typecheck lint build
    @echo "✅ All checks passed"

# =============================================================================
# Deployment
# =============================================================================

# Deploy to dev.nomadianelite.com
push-dev:
    #!/usr/bin/env bash
    set -euo pipefail
    
    echo "🔨 Building for dev..."
    bun run build
    
    echo "🚀 Deploying to dev.nomadianelite.com..."
    bunx wrangler pages deploy dist --project-name=nomadian-frontend --branch=dev
    
    echo "✅ Dev deployment complete! → dev.nomadianelite.com"

# Deploy to production (nomadianelite.com)
push:
    #!/usr/bin/env bash
    set -euo pipefail
    
    echo "🔨 Building for production..."
    bun run build
    
    echo "🚀 Deploying to production..."
    bunx wrangler pages deploy dist --project-name=nomadian-frontend
    
    echo "✅ Production deployment complete!"

# =============================================================================
# Supabase Edge Functions
# =============================================================================

# Deploy Edge Function to Supabase
deploy-functions:
    bunx supabase functions deploy send-welcome-email --project-ref $SUPABASE_PROJECT_REF

# Set Resend API key secret
set-resend-secret:
    bunx supabase secrets set RESEND_API_KEY=re_hkAi38ZW_PPvbXBaYre27wk6q2bcq8rCM --project-ref $SUPABASE_PROJECT_REF

# Deploy Edge Function and set secrets (all-in-one)
deploy-email:
    #!/usr/bin/env bash
    set -euo pipefail
    
    if [ -z "${SUPABASE_PROJECT_REF:-}" ]; then
        echo "❌ Error: SUPABASE_PROJECT_REF not set"
        echo "   Run: export SUPABASE_PROJECT_REF=your-project-ref"
        exit 1
    fi
    
    echo "🚀 Deploying send-welcome-email function..."
    bunx supabase functions deploy send-welcome-email --project-ref $SUPABASE_PROJECT_REF
    
    echo "🔐 Setting RESEND_API_KEY secret..."
    bunx supabase secrets set RESEND_API_KEY=re_hkAi38ZW_PPvbXBaYre27wk6q2bcq8rCM --project-ref $SUPABASE_PROJECT_REF
    
    echo "✅ Edge function deployed and secrets configured!"

# =============================================================================
# Utilities
# =============================================================================

# Clean build artifacts
clean:
    rm -rf dist .vite node_modules/.vite

# Update dependencies
update:
    bun update
