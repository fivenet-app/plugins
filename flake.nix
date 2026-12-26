# Based upon https://github.com/the-nix-way/dev-templates
{
  description = "Basic flake for FiveNet plugins development";

  inputs = {
    nixpkgs.url = "github:nixos/nixpkgs?ref=nixos-unstable";
  };

  outputs = { self, nixpkgs }:
    let
      supportedSystems = [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      forEachSupportedSystem = f: nixpkgs.lib.genAttrs supportedSystems (system: f {
        pkgs = import nixpkgs {
          inherit system;
          overlays = [ self.overlays.default ];
        };
      });
    in
    {
      overlays.default = final: prev: {};

      devShells = forEachSupportedSystem ({ pkgs }: {
        default = pkgs.mkShell {
          packages = with pkgs; [
            # FiveM development
            lua5_4

            # NodeJS stuff
            nodejs_22
            pnpm_12
            yarn

            # Utilities
            ripgrep
            sd
            libwebp
          ];
        };
      });
    };

}
