import type { GuideTier } from '../types';

/**
 * Preloaded Emergency vs. Core Medicine classifications for the 87 initial guides,
 * captured from live clinical-acuity classification so startup is instant.
 * Newly synced PDFs are classified automatically during sync.
 */
export const PRELOADED_TIERS: Record<string, GuideTier> = {
  '1WA3nLuwigRVu_Qzh50CZraHOZW_FFWAA': 'Core', // Approach to hypertension
  '1t9vy9LefPoNwsjJ2zXDsBsOgkbEK93mG': 'Core', // 2D echo basics
  '1XOhbzoV8hrdIKnJHJDSq9x_lbDO3iW8C': 'Core', // Aplastic anaemia
  '1nR-NvTgb6T334xAnQ9Y2x2Jvu7jZgv7l': 'Emergency', // Anaphylaxis
  '1dwAWmm6Ax2QobKP0rXYdni-OgQWLHLq6': 'Core', // Steroids across conditions
  '1ZHEN1ojde1gSJ8hsXapVL_xKtB2n45ah': 'Emergency', // DKA HHS
  '10g1MOJiYczWeRJ31JilzXcVL0KD1qXY4': 'Emergency', // Hypertensive crisis drugs drips and protocols
  '10EXC3I64RhYfUG_pk2oD410SFAeiCkIM': 'Emergency', // ALD CLD decompensation
  '1u6ckheW1YOcjFbl2YuE2pVHvL_Qfe6P-': 'Emergency', // Vasopressors and inotropes
  '1-IHTNtN7EiAugd-Hr_lCLvjf3_pwu3FH': 'Emergency', // Acute stroke
  '1_qPbBg68dW11x_yPslAMbb9LnhHPylZ-': 'Core', // SLE systemic lupus erythematosus
  '1vROCPgJy_zxC9MnPzwzwQt-vZ1C4RIW_': 'Emergency', // Pulmonary thromboembolism
  '1rPOpPszC5xf5Hum51m_6AXio8RAuEwLC': 'Emergency', // CKD emergencies and urgent dialysis
  '1OabdnRE-K3xqGzmVjL0_i_plS2INZCNX': 'Core', // LRTI CAP HAP VAP
  '1Z4ixEOWBevOFScmVGjlqmqMw9EFOwEXM': 'Emergency', // Acute LVF pulmonary oedema
  '1yrGc-v6svB-KpMkueQrzIEhZ4KxcVqUm': 'Core', // Antiphospholipid syndrome APS APLA
  '1_OAxLaObDf02w6JS1soEPgbJ03X9iFAf': 'Core', // Acute febrile illness dengue malaria lepto scrub
  '1t0g52b4cVGUcqxBEKY8DEgE8DU3-ZsNx': 'Core', // ATT induced hepatitis
  '10S8GdqNZwHHJcOx1-8Ual1dFSaC49gTA': 'Emergency', // ACS STEMI
  '1pJdrUltz2cRhL8y91bOJ0npqLNalARhE': 'Emergency', // Snake bite
  '18ZwB19ctGCVRMXXdIq9MIY1YHUSO_Hjh': 'Core', // GDMT guideline-directed medical therapy in heart failure
  '13qE-2dFwDx1dxw5egGwlPk7W5rm10-4f': 'Emergency', // Arrhythmias and ECG patterns
  '1xKEgBnDRAPt72jbne2WNfjszzQJQSHDV': 'Core', // TB preventive treatment TPT
  '1z66Ro2M86LutCJSX91t6p1XUNsFcs4TL': 'Core', // Anaemia
  '1Y7grMyja_fo_rz9bnEJ_WQL8ujYDsINd': 'Emergency', // Oxygen support and ventilation
  '11E1yGV5VIg8FDgBangRtaGBF228hUZD_': 'Core', // Pulmonary TB
  '1bWlh3yhxbw-5-c5AIa1CdMQYUsGnCqTa': 'Emergency', // Tetanus
  '1qSrLkFQ39QV00R7hCnCixcRqpin6Zjth': 'Emergency', // OP poisoning
  '1e84Lwb65zF6UAutZSB1D1D_L7eTw3pKR': 'Core', // Approach to hypothyroidism
  '1QWjn9opf0ctpRuB-ETE78XFXHjXwpW1w': 'Core', // Hepatitis B
  '1SSUipgRqv17fW_KzZ-tnQOvd9aeoLoMK': 'Emergency', // Heart failure ADHF
  '1J_OoIV4L7M5f8p6oUHfc5s3pTWNTDn1R': 'Core', // Tobacco withdrawal and cessation
  '17Scj1O4b7YHxW4DQBG500l6Z2DXmsBvy': 'Core', // HIV
  '1ETmmYm6EHVruOjdGFy29JIHQZPeCwxIw': 'Core', // Insulin and dosing
  '1o74KWKBJdqhymTbtukLW_gv2TjICWsGe': 'Core', // NMOSD MOGAD neuromyelitis optica
  '1o_EiMgtr3lrZELfteeSUwIDgjeL4gHaZ': 'Emergency', // Cerebral venous sinus thrombosis CVST
  '1T5MmIpK5vQO0KoK1yDTncRiRomHgp-w2': 'Core', // Infective endocarditis IE
  '1f_9aN0-m4EH2Qk7v4qKiVB8C6keK_VNw': 'Core', // Acute rheumatic fever ARF
  '1OgmXtCrKH8wz-fuKqWwlJW3kLG6t8Pm0': 'Emergency', // Hypoglycaemia
  '1HPb9v-Sv_KZ5qWHORWn9yaaOdyzyS_dM': 'Emergency', // TB meningitis
  '1s4xFrcP_mnPYIzrN7q_Q8nNpG-BeF2ox': 'Core', // Sjogren disease
  '1Lp899-vDVJQMkYmob07uiH46uA9_LY_W': 'Core', // Rheumatoid arthritis
  '1KHSjC_UUwSS6NV52qot1GRVRVEqs_X_s': 'Core', // ITP immune thrombocytopenia
  '1jmQTRymfgxpc23tYSTqxJPLc3wDYdLzH': 'Core', // ILD interstitial lung disease
  '18E0wvxFJZguWcVlBRAJ4C7J_PvGWvlXe': 'Core', // Hepatitis C
  '1KWP-xZQXc-TzCwv5fozaeZ5v_whPPuDg': 'Core', // COPD stable GOLD management
  '1p7aKjs-3W2LUwr34DbA-EQ0PaGVJIcmG': 'Emergency', // Sepsis septic shock
  '1j7tyedHfsYzOBC2yYJsWyGcAxVEv2z5H': 'Emergency', // Status epilepticus
  '1jYBHGT0B9gifcb59vdwrxYFRAeYatVUs': 'Emergency', // Upper GI bleed
  '1Cl0mG77Sbh2zKwTukrqx_teGNnG1t9pr': 'Emergency', // Yellow phosphorus poisoning
  '1NOl5NPMSqrkwwY-bgJUQRZH9xl-nkDh3': 'Emergency', // UTI urosepsis
  '10QPSsFQLjUFhN2LzFmsP57n0HoZgaJ8s': 'Emergency', // Thrombotic microangiopathy TTP HUS
  '1oKZi7ANwwv5O2WFWs55lqmOSF4wsv9t8': 'Emergency', // Sodium disorders hypo hypernatraemia
  '12uK9q6R2IumJHRwyZwecXLvdxynVRZTr': 'Emergency', // Respiratory failure type 1 and type 2
  '1urD718BK-2i-77ltjFzXbmcHYAk4iJeV': 'Emergency', // Potassium disorders hypokalaemia
  '11TJVvn4BtFhhki2mKSsE-Pf5sqZrpurw': 'Emergency', // Hypertensive emergency
  '152GDsCuE0G3hd055ghssu57AXw8PPmS-': 'Emergency', // Hyperkalaemia
  '1L4FuMswn7qTOLhYPYtaq7f4zPs-MkRNG': 'Emergency', // CRBSI catheter-related bloodstream infection
  '1k4Lh_JVZSNvjye9_z-aQnf2TuFiKoseO': 'Emergency', // Calcium disorders hypo hypercalcaemia
  '1WEvLB5wQ_xr4nd0AMn3JdOdyFVvGyYUy': 'Emergency', // Altered sensorium
  '1zeIgabK33DJYD5bM9XZ70hCMJSB0fHi_': 'Emergency', // Acute severe asthma AECOPD
  '1frgOuCOKXf8GywqoiEQurOeUSu_enj1Y': 'Emergency', // Acute limb weakness paralysis
  '1DuOWNbQu5AmLKyKKJuWZbhPTtcFimIDt': 'Emergency', // Acute abdominal pain
  '1UoIQMrVaUcaabi5u69IYaTVn5xLap3OF': 'Core', // Pulmonary hypertension
  '1MkreA6fdQiVjUHjX1p4ajRuweeYMTNYQ': 'Core', // HIV-related conditions and management
  '1KJ9Lk5OmbYNJmghyOz-IQ0yaXtocVvCw': 'Core', // Adult vaccination
  '1k_R77RpfD5PwlHiHYtZNe9bp6d_sCiBn': 'Emergency', // Alcohol withdrawal
  '1-C3cDaRmG1f3McpAR77ubLItH8Bg1tqI': 'Core', // Multiple myeloma
  '1Hl6MgZAUSiWENlhwrnGKfiNlizdKjXIH': 'Core', // Nephrotic and nephritic syndrome
  '1itXOFKZTv-9HyQSts5cy2QP34kVf_VGe': 'Core', // Porphyria
  '11Zig6hEQHL1xuRGWYiVpvvPKekTlc-Qh': 'Emergency', // Hypertension in pregnancy
  '1Ppz5NjiNiFQZzlejTdQ6bIuQZmPyuN2i': 'Core', // Paroxysmal nocturnal hemoglobinuria PNH
  '1rdwfxuGMeXRfu64qZJ09u9ed3v5OR5Sy': 'Core', // Rheumatic heart disease RHD
  '1nv2dbXTU2-OxB-pVVeAqz2EvtM8zmrLQ': 'Emergency', // Hypertensive crisis drugs drips and protocols
  '1W4yFDMQ9E2UEIpocYIsOdtqaN9tK6hmM': 'Core', // Renal tubular acidosis
  '1PJfSuC7vlE8hGUrkOlYMA-4IT0ALH4BW': 'Core', // Approach to cough
  '1mI8DfHqJ7VtdduXLSKbIDmdu-Hc64P2K': 'Core', // Approach to dyspnoea
  '1-0IMvcdSV1oziOLfM4uEIUIKH76SyJYZ': 'Emergency', // Approach to chest discomfort
  '1n4EQGWOUivo3xPcFHbmoDWP1ccoOhpSh': 'Core', // Approach to pain
  '1Pv--qaJkraxM-hQ2DUPqGp_5orlA_cmA': 'Core', // Glomerulopathies and nephropathies
  '1yY_ddirHbsZK5k_Wu4P0whadTJmDwucM': 'Emergency', // Scorpion sting
  '1rKP8IsWGAzZ5uXU5qGK-QySKp_zTvoYf': 'Core', // Gout
  '1WOKdqjrLb9NXCy4Bj9a1kBN0p_Ek7dcy': 'Emergency', // Liver disorders autoimmune metabolic vascular ALF
  '1nvzNaNl1Yndp0IqSO7Gk7MLwazH_0vTW': 'Core', // Cardiorenal syndrome
  '1pvmg2WeGDSSrIjCk5Gwh0QtAYkynPdFv': 'Emergency', // Autoimmune encephalitis
  '1Az3HNSziZtTAU1jc_0Z0oXHmflhR-k5_': 'Core', // Amyloidosis
  '1kIVZ0R0rgdeS-NFUqiIOCdbzWlRKdrDB': 'Core', // Sarcoidosis
};
