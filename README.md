# PersonalT

## System management for personal trainers

This reopsitory was initiated using my template [Monorepo](https://github.com/Pyndzelek/Monorepo-Nextjs-ReactNative-Bun)

```
.
├── apps
│   ├── api          # Hono server
│   ├── mobile       # React Native
│   └── web          # Next.js 
├── packages
│   ├── db           # single source of truth
│   │   └── src
│   │       ├── client.ts    # db connention - postgresql
│   │       ├── schema       # Drizzle Table Definitions 
│   │       └── validation   # Zod Schemas and types
│   └── tsconfig     # Shared TypeScript configurations
├── turbo.json       
└── pnpm-workspace.yaml
```



The whole point of the application is to allow personal trainers to easily manage their clients. 
Trainer defines his own exercises library to later use those exercises in creating indivual workouts.
Idndividual workouts can be put together to create a full wokrout plan for one client.
Clients have access to their workout plan and exercise library through mobile app. There is a dedicated table in database to track workout completion where user can track progress and leave notes for the trainer.



# Screens (all built using shadcn components)
Exercises library
<img width="1680" height="926" alt="Zrzut ekranu 2026-02-15 o 21 01 32" src="https://github.com/user-attachments/assets/bd81ea50-7752-4174-9986-26b76175710b" />

Individual workouts
<img width="1680" height="929" alt="Zrzut ekranu 2026-02-15 o 21 01 42" src="https://github.com/user-attachments/assets/fc3e808c-2ef3-4280-a8cf-7e9bdc6acb8d" />

### Creating a workout plan (seperated into 3 steps)

<img width="1680" height="929" alt="Zrzut ekranu 2026-02-15 o 20 56 27" src="https://github.com/user-attachments/assets/dfb58c97-068a-490e-859e-bc8ee06a840d" />

<img width="1680" height="929" alt="Zrzut ekranu 2026-02-15 o 20 58 07" src="https://github.com/user-attachments/assets/946ca5db-b062-45b0-bcb0-788f46f13736" />

<img width="1680" height="928" alt="Zrzut ekranu 2026-02-15 o 20 59 23" src="https://github.com/user-attachments/assets/761f6505-1cca-4f10-8846-cd9ffe27daf0" />
Each workout plan can be assigned to one client.

