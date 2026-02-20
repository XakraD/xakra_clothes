RegisterCommand(Config.CommandOpen, function(source, args, rawCommand)
    OpenMenu()
end)

CreateThread(function()
    while Config.KeyOpen do
        local t = 500

        if not IsNuiFocused() then
            t = 0

            if IsDisabledControlJustReleased(0, joaat(Config.KeyOpen)) then
                OpenMenu()
            end
        end

        Wait(t)
    end
end)

function OpenMenu()
    SendNUIMessage({
        type = 'Open',
        Clothes = Config.Clothes,
    })

    SetNuiFocus(true, true)
    SetNuiFocusKeepInput(true)
    PlaySoundFrontend("BACK", "RDRO_Character_Creator_Sounds", true, 0)

    while IsNuiFocused() do
        DisableAllControlActions(0)
        EnableControlAction(0, joaat('INPUT_PUSH_TO_TALK'), true)
        Wait(0)
    end
end

RegisterNUICallback('Close', function(args, cb)
    SetNuiFocus(false, false)
    SetNuiFocusKeepInput(false)
    PlaySoundFrontend("BACK", "RDRO_Character_Creator_Sounds", true, 0)
end)

RegisterNUICallback('EjecuteCommand', function(args, cb)
    if args.Command then
        ExecuteCommand(args.Command)
    end
end)