package com.aman.app.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Default Material 3 typography. Text alignment is left to the layout
// direction (RTL for the Arabic UI), so no explicit textAlign is set here.
val Typography = Typography(
    bodyLarge = TextStyle(
        fontFamily = FontFamily.Default,
        fontWeight = FontWeight.Normal,
        fontSize = 16.sp,
        lineHeight = 24.sp,
        letterSpacing = 0.5.sp
    )
    // Other default text styles to override
    // titleLarge = TextStyle(
    //     fontFamily = FontFamily.Default,
    //     fontWeight = FontWeight.Normal,
    //     fontSize = 22.sp,
    //     lineHeight = 28.sp,
    //     letterSpacing = 0.sp
    // )
)
