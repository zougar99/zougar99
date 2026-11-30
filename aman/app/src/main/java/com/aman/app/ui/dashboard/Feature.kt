package com.aman.app.ui.dashboard

import androidx.annotation.StringRes
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Camera
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.Wifi
import androidx.compose.ui.graphics.vector.ImageVector
import com.aman.app.R
import com.aman.app.ui.navigation.AmanRoute

/**
 * One card on the dashboard. Text is referenced by string resource id so it
 * stays editable/translatable in res/values/strings.xml (and values-en).
 */
data class Feature(
    val id: String,
    val route: String,
    @StringRes val titleRes: Int,
    @StringRes val subtitleRes: Int,
    val icon: ImageVector
)

/**
 * The four features shown on the dashboard, in display order.
 * Each feature is implemented separately in a later step; for now every
 * card navigates to a placeholder screen.
 */
fun defaultFeatures(): List<Feature> = listOf(
    Feature(
        id = "alarm",
        route = AmanRoute.Alarm,
        titleRes = R.string.feature_alarm_title,
        subtitleRes = R.string.feature_alarm_subtitle,
        icon = Icons.Filled.Notifications
    ),
    Feature(
        id = "camera",
        route = AmanRoute.Camera,
        titleRes = R.string.feature_camera_title,
        subtitleRes = R.string.feature_camera_subtitle,
        icon = Icons.Filled.Camera
    ),
    Feature(
        id = "vault",
        route = AmanRoute.Vault,
        titleRes = R.string.feature_vault_title,
        subtitleRes = R.string.feature_vault_subtitle,
        icon = Icons.Filled.Lock
    ),
    Feature(
        id = "wifi",
        route = AmanRoute.Wifi,
        titleRes = R.string.feature_wifi_title,
        subtitleRes = R.string.feature_wifi_subtitle,
        icon = Icons.Filled.Wifi
    )
)
