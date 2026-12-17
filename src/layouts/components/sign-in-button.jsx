// import Button from "@mui/material/Button";

// import { RouterLink } from "@/routes/components";
// import { paths } from "@/routes/paths";

// import { useAppSelector } from "@/redux/hooks";

// // ----------------------------------------------------------------------

// export function SignInButton({ sx, ...other }) {
//   const { vendor } = useAppSelector((state) => state.vendor);

//   return (
//     <Button
//       component={RouterLink}
//       href={paths.auth.signIn}
//       variant="outlined"
//       sx={[
//         {
//           ...(vendor?.primary_color && {
//             borderColor: vendor.primary_color,
//             color: vendor.primary_color,
//             '&:hover': {
//               borderColor: vendor.primary_color,
//               backgroundColor: `${vendor.primary_color}14`,
//             },
//           }),
//         },
//         ...(Array.isArray(sx) ? sx : [sx]),
//       ]}
//       {...other}
//     >
//       Sign in
//     </Button>
//   );
// }
import { RouterLink } from "@/routes/components";
import { paths } from "@/routes/paths";


// ----------------------------------------------------------------------

export function SignInButton({ className, ...other }) {
  return (
    <RouterLink
      href={paths.auth.signIn}
      className={`inline-flex lg:min-h-11 min-h-8 items-center justify-center whitespace-nowrap rounded-full bg-gradient-to-r max-sm:!px-3 from-primary to-[color-mix(in_srgb,var(--primary)_55%,var(--accent))] px-5 lg:text-sm text-[12px] font-semibold text-on-primary shadow-soft hover:-translate-y-0.5 hover:brightness-110 ${className ?? ""}`}
      {...other}
    >
      Sign in
    </RouterLink>
  );
}
