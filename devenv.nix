{
  pkgs,
  ...
}:

{
  packages = [ pkgs.git ];

  languages = {
    typescript.enable = true;
    deno.enable = true;

    javascript = {
      enable = true;

      pnpm.enable = true;
      bun.enable = true;
    };
  };
}
