import child from 'node:child_process';
import { readFileSync } from 'node:fs';
import semver from 'semver';

function getNpmTag(prerelease: readonly (string | number)[] | null): string {
  const type = typeof prerelease?.[0] !== 'string' ? null : prerelease[0];

  switch (type) {
    case null:
      return 'latest';

    case 'alpha':
    case 'beta':
    case 'next':
    case 'rc':
      return type;

    default:
      return 'next';
  }
}

function release() {
  // This environment variable is injected in Github Actions
  //
  // ```yml
  // - run: node scripts/release.mjs
  //   env:
  //     GITHUB_REF_NAME: ${{ github.ref_name }}
  // ```
  const tag = process.env.GITHUB_REF_NAME;
  if (!tag) return;

  // The tag name format is: `v{version}`
  const manifest = JSON.parse(readFileSync('package.json', 'utf8'));
  if (!tag.startsWith('v') || !semver.valid(tag) || tag.slice(1) !== manifest.version) {
    throw new Error(`Tag "${tag}" does not match package.json version "${String(manifest.version)}"`);
  }

  const prerelease = semver.prerelease(tag);
  const npmTag = getNpmTag(prerelease);

  const cmd = `pnpm publish --tag ${npmTag} --access public --no-git-checks`;
  console.info(cmd);
  child.execSync(cmd, { encoding: 'utf-8', stdio: 'inherit' });
}

release();
