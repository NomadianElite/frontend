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
# Utilities
# =============================================================================

# Clean build artifacts
clean:
    rm -rf dist .vite node_modules/.vite

# Update dependencies
update:
    bun update
